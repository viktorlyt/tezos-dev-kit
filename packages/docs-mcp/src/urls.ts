const ALLOWED_HOSTS = new Set(["docs.tezos.com", "docs.etherlink.com"]);

export function normalizeDocUrl(input: string): string | null {
  try {
    const url = new URL(input);
    if (url.protocol !== "https:") {
      return null;
    }
    if (!ALLOWED_HOSTS.has(url.hostname)) {
      return null;
    }
    url.hash = "";
    url.search = "";
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    return `${url.origin}${pathname === "/" ? "/" : pathname}`;
  } catch {
    return null;
  }
}

export function isAllowedDocUrl(input: string): boolean {
  return normalizeDocUrl(input) !== null;
}

export function sourceFromUrl(input: string): "tezos" | "etherlink" | null {
  const normalized = normalizeDocUrl(input);
  if (!normalized) {
    return null;
  }
  return normalized.startsWith("https://docs.tezos.com") ? "tezos" : "etherlink";
}
