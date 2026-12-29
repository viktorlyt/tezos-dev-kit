import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isAllowedDocUrl,
  normalizeDocUrl,
  sourceFromUrl,
} from "../packages/docs-mcp/src/urls";

describe("URL checks", () => {
  it("accepts official docs hosts", () => {
    assert.equal(
      normalizeDocUrl(
        "https://docs.etherlink.com/evm/get-started/network-information/",
      ),
      "https://docs.etherlink.com/evm/get-started/network-information",
    );
    assert.equal(sourceFromUrl("https://docs.tezos.com/dApps/taquito"), "tezos");
    assert.equal(isAllowedDocUrl("https://docs.tezos.com/"), true);
  });

  it("rejects other hosts, http, and invalid values", () => {
    assert.equal(isAllowedDocUrl("https://example.com/docs"), false);
    assert.equal(isAllowedDocUrl("http://docs.tezos.com/dApps/taquito"), false);
    assert.equal(isAllowedDocUrl("not a url"), false);
    assert.equal(
      isAllowedDocUrl("https://docs.etherlink.com.evil.example/"),
      false,
    );
  });
});
