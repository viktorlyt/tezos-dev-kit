import { loadIndex } from "../src/index-store.js";
import { readPage, searchDocs } from "../src/tools.js";

const index = loadIndex();

console.log(
  index.sample
    ? "Using SAMPLE DATA because the live index is missing."
    : `Using index generated at ${index.generatedAt} with ${index.pages.length} pages.`,
);

const queries = [
  { query: "Etherlink Shadownet chain id", source: "etherlink" as const },
  { query: "connect Taquito Shadownet", source: "tezos" as const },
  { query: "wallet custom EVM networks" },
];

for (const item of queries) {
  console.log(`\n=== search_docs(${JSON.stringify(item.query)}) ===`);
  console.log(searchDocs(item.query, item.source, index).content[0]?.text);
}

console.log("\n=== read_page(network information) ===");
console.log(
  readPage(
    "https://docs.etherlink.com/evm/get-started/network-information",
    index,
  ).content[0]?.text.slice(0, 700),
);

console.log("\n=== read_page(rejected url) ===");
console.log(readPage("https://example.com", index).content[0]?.text);
