import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SAMPLE_INDEX } from "../packages/docs-mcp/src/sample-index";
import { readPage, searchDocs } from "../packages/docs-mcp/src/tools";

describe("MCP tools", () => {
  it("returns source links from search_docs", () => {
    const result = searchDocs(
      "Shadownet chain id",
      "etherlink",
      SAMPLE_INDEX,
    );
    const text = result.content[0]?.text ?? "";
    assert.match(text, /Source: https:\/\/docs\.etherlink\.com\//);
    assert.match(text, /SAMPLE DATA/);
  });

  it("returns a source link from read_page", () => {
    const result = readPage(
      "https://docs.tezos.com/dApps/taquito",
      SAMPLE_INDEX,
    );
    const text = result.content[0]?.text ?? "";
    assert.equal(result.isError, undefined);
    assert.match(text, /Source: https:\/\/docs\.tezos\.com\/dApps\/taquito/);
  });

  it("rejects URLs outside the indexed docs", () => {
    const result = readPage("https://example.com/secret", SAMPLE_INDEX);
    assert.equal(result.isError, true);
    assert.match(result.content[0]?.text ?? "", /Rejected URL/);
  });
});
