import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SAMPLE_INDEX } from "./sample-index.js";
import type { DocsIndex } from "./types.js";
import { normalizeDocUrl } from "./urls.js";

const here = dirname(fileURLToPath(import.meta.url));

function candidatePaths(): string[] {
  return [
    join(here, "..", "data", "index.json"),
    join(here, "..", "..", "data", "index.json"),
    join(process.cwd(), "packages", "docs-mcp", "data", "index.json"),
    join(process.cwd(), "data", "index.json"),
  ];
}

export function loadIndex(): DocsIndex {
  for (const path of candidatePaths()) {
    try {
      const parsed = JSON.parse(readFileSync(path, "utf8")) as DocsIndex;
      if (parsed.pages?.length && parsed.sections?.length) {
        return parsed;
      }
    } catch {
      // Try the next candidate path.
    }
  }
  return SAMPLE_INDEX;
}

export function findPage(index: DocsIndex, url: string) {
  const normalized = normalizeDocUrl(url);
  if (!normalized) {
    return null;
  }
  return (
    index.pages.find((page) => normalizeDocUrl(page.url) === normalized) ?? null
  );
}
