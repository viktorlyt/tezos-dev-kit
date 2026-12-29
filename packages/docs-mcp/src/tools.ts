import { loadIndex, findPage } from "./index-store.js";
import { searchSections } from "./search.js";
import type { DocSource, DocsIndex } from "./types.js";
import { isAllowedDocUrl } from "./urls.js";

export type ToolTextResult = {
  content: { type: "text"; text: string }[];
  isError?: boolean;
};

function asSource(value: unknown): DocSource | undefined {
  if (value === "tezos" || value === "etherlink") {
    return value;
  }
  return undefined;
}

export function searchDocs(
  query: string,
  source?: string,
  index: DocsIndex = loadIndex(),
): ToolTextResult {
  const hits = searchSections(index.sections, query, asSource(source));
  const sampleNote = index.sample
    ? "SAMPLE DATA: the live docs download failed or has not been built, so these results come from a small bundled sample.\n\n"
    : "";

  if (hits.length === 0) {
    return {
      content: [
        {
          type: "text",
          text: `${sampleNote}No matching sections found for "${query}".`,
        },
      ],
    };
  }

  const body = hits
    .map(
      (hit, i) =>
        `${i + 1}. ${hit.title} — ${hit.heading}\n${hit.snippet}\nSource: ${hit.url}`,
    )
    .join("\n\n");

  return {
    content: [{ type: "text", text: `${sampleNote}${body}` }],
  };
}

export function readPage(
  url: string,
  index: DocsIndex = loadIndex(),
): ToolTextResult {
  if (!isAllowedDocUrl(url)) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `Rejected URL. read_page only accepts indexed pages on https://docs.tezos.com or https://docs.etherlink.com. Source requested: ${url}`,
        },
      ],
    };
  }

  const page = findPage(index, url);
  if (!page) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `That URL is not in the indexed docs. Source requested: ${url}`,
        },
      ],
    };
  }

  const sampleNote = index.sample
    ? "SAMPLE DATA: this page text comes from a small bundled sample.\n\n"
    : "";

  return {
    content: [
      {
        type: "text",
        text: `${sampleNote}${page.title}\n\n${page.text}\n\nSource: ${page.url}`,
      },
    ],
  };
}
