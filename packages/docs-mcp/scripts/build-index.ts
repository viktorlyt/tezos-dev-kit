import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SAMPLE_INDEX } from "../src/sample-index.js";
import type { DocPage, DocSection, DocsIndex } from "../src/types.js";
import { normalizeDocUrl } from "../src/urls.js";

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = join(here, "..", "data");
const ETHERLINK_DUMP = "https://docs.etherlink.com/llms-full.txt";
const TEZOS_SITEMAP = "https://docs.tezos.com/sitemap.xml";

async function fetchText(url: string): Promise<string> {
  const response = await fetch(url, {
    headers: { "user-agent": "tezos-dev-kit-docs-mcp/0.1" },
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.text();
}

function decodeEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) =>
      String.fromCharCode(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, value: string) =>
      String.fromCharCode(Number(value)),
    )
    .replace(/[\u200B-\u200D\uFEFF]/g, "");
}

function titleFromUrl(url: string): string {
  const slug = url.split("/").filter(Boolean).at(-1) ?? "documentation";
  return slug
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function sectionsFromText(
  page: DocPage,
  markdownOrText: string,
): DocSection[] {
  const chunks = markdownOrText.split(/\n(?=#{1,3} )/g);
  const sections: DocSection[] = [];

  for (const [index, chunk] of chunks.entries()) {
    const lines = chunk.trim().split("\n");
    const headingLine = lines[0] ?? page.title;
    const heading =
      headingLine
        .replace(/^#{1,3}\s+/, "")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .trim() || page.title;
    const text = lines.slice(headingLine.startsWith("#") ? 1 : 0).join("\n").trim();
    if (!text && index > 0) {
      continue;
    }
    sections.push({
      id: `${page.source}:${page.url}:${index}`,
      source: page.source,
      title: page.title,
      heading,
      url: page.url,
      text: text || page.text.slice(0, 1200),
    });
  }

  if (sections.length === 0) {
    sections.push({
      id: `${page.source}:${page.url}:0`,
      source: page.source,
      title: page.title,
      heading: page.title,
      url: page.url,
      text: page.text.slice(0, 2000),
    });
  }

  return sections;
}

function nearestHeading(before: string, fallback: string): string {
  const headings = [...before.matchAll(/^#{1,3} (.+)$/gm)];
  const last = headings.at(-1)?.[1]?.trim();
  return last || fallback;
}

function parseEtherlinkDump(dump: string): { pages: DocPage[]; sections: DocSection[] } {
  const pages: DocPage[] = [];
  const sections: DocSection[] = [];
  const matches = [...dump.matchAll(/^URL: (https:\/\/docs\.etherlink\.com\S*)\s*$/gm)];

  for (const [index, match] of matches.entries()) {
    const url = normalizeDocUrl(match[1] ?? "");
    if (!url || match.index === undefined) {
      continue;
    }
    const start = match.index + match[0].length;
    const end = matches[index + 1]?.index ?? dump.length;
    const before = dump.slice(matches[index - 1]?.index ?? 0, match.index);
    const text = dump.slice(start, end).replace(/^#{1,3} .+$/gm, (heading) => `\n${heading}\n`).trim();
    const nearbyHeading = nearestHeading(before.slice(-240), "");
    const title = nearbyHeading || titleFromUrl(url);
    const page: DocPage = {
      url,
      title,
      source: "etherlink",
      text,
    };
    pages.push(page);
    sections.push(...sectionsFromText(page, text));
  }

  return { pages, sections };
}

function parseSitemap(xml: string): string[] {
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => normalizeDocUrl(match[1] ?? ""))
    .filter((url): url is string => Boolean(url))
    .filter((url) => url !== "https://docs.tezos.com/markdown-page");
}

function extractTezosArticle(html: string): { title: string; text: string; markdownish: string } {
  const articleMatch =
    html.match(/<div[^>]*theme-doc-markdown[^>]*>([\s\S]*?)<\/article>/i) ??
    html.match(/<article[\s\S]*?>([\s\S]*?)<\/article>/i);
  const articleHtml = articleMatch?.[1] ?? html;
  const title =
    decodeEntities(
      articleHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() ??
        "Tezos documentation",
    );
  const markdownish = decodeEntities(
    articleHtml
      .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, "\n# $1\n")
      .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, "\n## $1\n")
      .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, "\n### $1\n")
      .replace(/<p[^>]*>/gi, "\n")
      .replace(/<li[^>]*>/gi, "\n- ")
      .replace(/<[^>]+>/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
  );
  return {
    title,
    text: htmlToText(articleHtml),
    markdownish,
  };
}

async function fetchTezosPages(urls: string[]): Promise<DocPage[]> {
  const pages: DocPage[] = [];
  const concurrency = 6;

  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map(async (url) => {
        const html = await fetchText(url);
        const extracted = extractTezosArticle(html);
        return {
          url,
          title: extracted.title,
          source: "tezos" as const,
          text: extracted.markdownish || extracted.text,
          markdownish: extracted.markdownish,
        };
      }),
    );
    for (const page of results) {
      pages.push({
        url: page.url,
        title: page.title,
        source: page.source,
        text: page.text,
      });
    }
  }

  return pages;
}

async function buildLiveIndex(): Promise<DocsIndex> {
  const [etherlinkDump, sitemap] = await Promise.all([
    fetchText(ETHERLINK_DUMP),
    fetchText(TEZOS_SITEMAP),
  ]);

  const etherlink = parseEtherlinkDump(etherlinkDump);
  if (etherlink.pages.length < 10) {
    throw new Error("Etherlink dump did not contain enough pages.");
  }

  const tezosUrls = parseSitemap(sitemap);
  if (tezosUrls.length < 10) {
    throw new Error("Tezos sitemap did not contain enough pages.");
  }

  const tezosPages = await fetchTezosPages(tezosUrls);
  const tezosSections = tezosPages.flatMap((page) =>
    sectionsFromText(page, page.text),
  );

  return {
    generatedAt: new Date().toISOString(),
    sample: false,
    pages: [...etherlink.pages, ...tezosPages],
    sections: [...etherlink.sections, ...tezosSections],
  };
}

function readExistingLiveIndex(path: string): DocsIndex | null {
  try {
    const parsed = JSON.parse(readFileSync(path, "utf8")) as Partial<DocsIndex>;
    if (
      parsed.sample === false &&
      Array.isArray(parsed.pages) &&
      parsed.pages.length > 0 &&
      Array.isArray(parsed.sections) &&
      parsed.sections.length > 0
    ) {
      return parsed as DocsIndex;
    }
  } catch {
    // Missing or unreadable index.
  }
  return null;
}

async function main() {
  mkdirSync(dataDir, { recursive: true });
  const indexPath = join(dataDir, "index.json");
  let index: DocsIndex;

  try {
    index = await buildLiveIndex();
    console.error(
      `Built live index with ${index.pages.length} pages and ${index.sections.length} sections.`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const existing = readExistingLiveIndex(indexPath);
    if (existing) {
      console.error(
        `Docs refresh failed (${message}). Keeping the existing live index from ${existing.generatedAt} with ${existing.pages.length} pages.`,
      );
      return;
    }
    console.error(`Docs download failed (${message}). Writing SAMPLE DATA index.`);
    index = {
      ...SAMPLE_INDEX,
      generatedAt: new Date().toISOString(),
      sample: true,
    };
  }

  writeFileSync(indexPath, JSON.stringify(index));
  writeFileSync(
    join(dataDir, "STATUS.txt"),
    index.sample
      ? "SAMPLE DATA: live docs download failed or was skipped.\n"
      : `Live index generated at ${index.generatedAt}\n`,
  );
}

await main();
