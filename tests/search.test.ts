import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SAMPLE_INDEX } from "../packages/docs-mcp/src/sample-index";
import {
  scoreSection,
  searchSections,
  snippetFor,
} from "../packages/docs-mcp/src/search";

describe("search ranking", () => {
  it("ranks a title and heading match above a weaker text match", () => {
    const hits = searchSections(
      SAMPLE_INDEX.sections,
      "Shadownet chain id",
      "etherlink",
    );

    assert.ok(hits.length > 0);
    assert.equal(
      hits[0]?.url,
      "https://docs.etherlink.com/evm/get-started/network-information",
    );
    assert.match(hits[0]?.snippet ?? "", /127823/);
  });

  it("filters by source", () => {
    const hits = searchSections(SAMPLE_INDEX.sections, "Taquito", "tezos");
    assert.ok(hits.every((hit) => hit.source === "tezos"));
    assert.equal(hits[0]?.url, "https://docs.tezos.com/dApps/taquito");
  });

  it("gives title matches a higher score than body-only matches", () => {
    const network = SAMPLE_INDEX.sections[0]!;
    const wallet = SAMPLE_INDEX.sections[1]!;
    assert.ok(
      scoreSection(network, "Network information") >
        scoreSection(wallet, "Network information"),
    );
  });

  it("does not treat a token as a match inside a longer word", () => {
    const section = {
      ...SAMPLE_INDEX.sections[1]!,
      title: "Wallet",
      heading: "Overview",
      text: "This page describes valid identifiers for custom networks.",
    };
    assert.equal(scoreSection(section, "id"), 0);
  });
});

describe("search snippets", () => {
  it("centers on the first matching term and keeps whole words", () => {
    const before = "alpha bravo charlie delta ".repeat(10);
    const after = "echo foxtrot golf hotel ".repeat(10);
    const text = `${before}target ${after}second`;
    const snippet = snippetFor(text, "second target", 40);

    assert.match(snippet, /^….*…$/);
    const body = snippet.slice(1, -1);
    const words = new Set(text.split(" "));
    assert.ok(body.split(" ").every((word) => words.has(word)));
    const offset = body.indexOf("target");
    assert.ok(Math.abs(offset - body.length / 2) < 15);
  });

  it("strips basic markdown", () => {
    const text = [
      "## Network **setup**",
      "Read the [wallet guide](/wallets) with *care* and `viem`.",
      "```ts",
      "const x = 1;",
      "```",
    ].join("\n");
    assert.equal(
      snippetFor(text, "wallet"),
      "Network setup Read the wallet guide with care and viem. const x = 1;",
    );
  });
});
