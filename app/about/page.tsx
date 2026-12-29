import type { Metadata } from "next";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="site-shell prose-kit py-12">
      <p className="mb-3 text-sm uppercase tracking-[0.18em] text-teal">About</p>
      <h1>How this kit sits next to existing tools</h1>
      <p>
        tezos-dev-kit is a small proof of concept. Several existing resources
        already help people build on Tezos and Etherlink. This project does not
        replace them.
      </p>

      <h2>Useful tools that already exist</h2>
      <ul>
        <li>
          The official tutorials on{" "}
          <a href="https://docs.tezos.com/">docs.tezos.com</a> and{" "}
          <a href="https://docs.etherlink.com/">docs.etherlink.com</a> are the
          source of truth for network parameters, wallets, and protocol
          behavior.
        </li>
        <li>
          The community{" "}
          <a href="https://github.com/TheTezosCommunity/nextjs-tezos-wallet-boilerplate">
            Next.js Tezos wallet boilerplate
          </a>{" "}
          is a fuller Tezos L1 starter with multi-wallet support.
        </li>
        <li>
          The{" "}
          <a href="https://docs.tezos.com/overview/chatbot">
            docs.tezos.com AI chatbot
          </a>{" "}
          answers documentation questions on the Tezos docs site.
        </li>
        <li>
          Existing Tezos MCP servers cover other jobs, including protocol and
          TZIP search, and wallet or chain actions.
        </li>
      </ul>

      <h2>What tezos-dev-kit adds</h2>
      <p>
        This kit adds matching Next.js paths for Etherlink with wagmi and viem
        and for Tezos L1 with Taquito, and it brings the public developer docs
        into a coding assistant through a read-only MCP server that always
        returns the source link.
      </p>

      <h2 id="starter">Starter templates in this proof of concept</h2>
      <ul>
        <li>
          <code>templates/etherlink-nextjs</code> is a Next.js + wagmi + viem
          starter for Etherlink Mainnet and Shadownet, with a connect button, a
          counter read, and a write button.
        </li>
        <li>
          <code>templates/tezos-taquito-example</code> is a minimal TypeScript
          script that reads the Tezos L1 head block level with Taquito.
        </li>
      </ul>
      <p>
        The planned full kit would add complete tutorial paths, minting and
        payment examples, and an npm release of the MCP server. Those pieces
        are not part of this proof of concept.
      </p>
      <p>
        Repository: <a href={REPO_URL}>{REPO_URL}</a>
      </p>
    </main>
  );
}
