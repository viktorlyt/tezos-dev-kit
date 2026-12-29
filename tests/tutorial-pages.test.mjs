import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { compile } from "@mdx-js/mdx";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as runtime from "react/jsx-runtime";

const TUTORIALS = [
  {
    slug: "etherlink-setup",
    title: "Set up a Next.js app for Etherlink",
  },
  {
    slug: "connect-wallet",
    title: "Connect a wallet",
  },
  {
    slug: "read-contract",
    title: "Read a contract",
  },
  {
    slug: "send-transaction",
    title: "Send a transaction on Shadownet",
  },
  {
    slug: "tezos-taquito",
    title: "Tezos L1 with Taquito (short)",
  },
];

function DocsLink({ href }) {
  return createElement(
    "p",
    null,
    createElement("a", { href }, "Read more in the official docs"),
  );
}

async function renderTutorial(slug) {
  const source = readFileSync(`app/tutorial/${slug}/page.mdx`, "utf8");
  const compiled = String(
    await compile(source, {
      outputFormat: "function-body",
    }),
  );
  const loaded = new Function(compiled)(runtime);

  return renderToStaticMarkup(
    createElement(loaded.default, {
      components: { DocsLink },
    }),
  );
}

describe("tutorial pages", () => {
  for (const tutorial of TUTORIALS) {
    it(`renders ${tutorial.slug}`, async () => {
      const html = await renderTutorial(tutorial.slug);
      assert.match(html, new RegExp(tutorial.title.replace(/[()]/g, "\\$&")));
      assert.match(html, /Read more in the official docs/);
      assert.match(html, /docs\.(etherlink|tezos)\.com/);
    });
  }
});
