import type { DocSection, DocSource, SearchHit } from "./types.js";

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "for",
  "how",
  "in",
  "is",
  "of",
  "on",
  "the",
  "to",
  "what",
]);

export function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

function hasToken(haystack: string, token: string): boolean {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i").test(haystack);
}

function countMatches(haystack: string, tokens: string[]): number {
  return tokens.reduce((total, token) => total + (hasToken(haystack, token) ? 1 : 0), 0);
}

export function snippetFor(text: string, query: string, radius = 180): string {
  const compact = text.replace(/\s+/g, " ").trim();
  if (!compact) {
    return "";
  }
  const lower = compact.toLowerCase();
  const tokens = tokenize(query);
  const index = tokens
    .map((token) => lower.indexOf(token))
    .filter((value) => value >= 0)
    .sort((a, b) => a - b)[0];

  if (index === undefined) {
    return compact.slice(0, radius * 2);
  }

  const start = Math.max(0, index - radius);
  const end = Math.min(compact.length, index + radius);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < compact.length ? "…" : "";
  return `${prefix}${compact.slice(start, end)}${suffix}`;
}

export function scoreSection(section: DocSection, query: string): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) {
    return 0;
  }

  const haystack = `${section.title} ${section.heading} ${section.text}`;
  const matched = countMatches(haystack, tokens);
  if (matched === 0) {
    return 0;
  }

  const coverage = matched / tokens.length;
  const titleHits = countMatches(section.title, tokens);
  const headingHits = countMatches(section.heading, tokens);
  const textHits = countMatches(section.text, tokens);
  const phrase = query.trim().toLowerCase();
  const phraseBonus =
    phrase.length > 3 && haystack.toLowerCase().includes(phrase) ? 10 : 0;
  const allTokensBonus = matched === tokens.length ? 12 : 0;

  return (
    coverage * 20 +
    titleHits * 8 +
    headingHits * 5 +
    textHits * 2 +
    phraseBonus +
    allTokensBonus
  );
}

export function searchSections(
  sections: DocSection[],
  query: string,
  source?: DocSource,
  limit = 5,
): SearchHit[] {
  return sections
    .filter((section) => (source ? section.source === source : true))
    .map((section) => ({
      title: section.title,
      heading: section.heading,
      snippet: snippetFor(section.text, query),
      url: section.url,
      source: section.source,
      score: scoreSection(section, query),
    }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit);
}
