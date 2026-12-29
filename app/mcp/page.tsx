import type { Metadata } from "next";
import { StaticCodeBlock } from "@/components/CodeBlock";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Docs MCP server",
};

const CURSOR_CONFIG = `{
  "mcpServers": {
    "tezos-docs": {
      "command": "npx",
      "args": ["-y", "tsx", "packages/docs-mcp/src/index.ts"]
    }
  }
}`;

const CLAUDE_CONFIG = `{
  "mcpServers": {
    "tezos-docs": {
      "command": "npx",
      "args": ["-y", "tsx", "/absolute/path/to/tezos-dev-kit/packages/docs-mcp/src/index.ts"]
    }
  }
}`;

export default function McpPage() {
  return (
    <main className="site-shell prose-kit py-12">
      <p className="mb-3 text-sm uppercase tracking-[0.18em] text-teal">
        Docs MCP server
      </p>
      <h1>Search the public docs from a coding assistant</h1>
      <p>
        The proof of concept includes a read-only MCP server in{" "}
        <code>packages/docs-mcp</code>. It searches a local index of the public
        Tezos and Etherlink developer docs and can read one indexed page. Every
        result includes the source URL.
      </p>
      <p>
        The server uses the stdio transport. It runs locally next to Cursor or
        Claude. It is not hosted on this Vercel site, and it does not need an
        API key.
      </p>

      <h2>Tools</h2>
      <ul>
        <li>
          <code>search_docs(query, source?)</code> returns the best matching
          sections with title, snippet, and source URL. <code>source</code> can
          be <code>tezos</code>, <code>etherlink</code>, or omitted for both.
        </li>
        <li>
          <code>read_page(url)</code> returns the text of one indexed page.
          URLs outside the indexed docs are rejected.
        </li>
      </ul>

      <h2>Example questions</h2>
      <div className="space-y-4">
        <section className="rounded-3xl border border-line bg-panel/70 p-5">
          <p className="text-text">What is the Etherlink Shadownet chain id?</p>
          <p>
            Etherlink Shadownet Testnet uses chain id 127823 and the public RPC{" "}
            <code>https://node.shadownet.etherlink.com</code>.
          </p>
          <p>
            Source:{" "}
            <a href="https://docs.etherlink.com/evm/get-started/network-information">
              https://docs.etherlink.com/evm/get-started/network-information
            </a>
          </p>
        </section>
        <section className="rounded-3xl border border-line bg-panel/70 p-5">
          <p className="text-text">How do I connect Taquito to Shadownet?</p>
          <p>
            Create a <code>TezosToolkit</code> with the public Shadownet node{" "}
            <code>https://rpc.shadownet.teztnets.com</code>.
          </p>
          <p>
            Source:{" "}
            <a href="https://docs.tezos.com/dApps/taquito">
              https://docs.tezos.com/dApps/taquito
            </a>
          </p>
        </section>
      </div>

      <h2>Cursor</h2>
      <p>
        From a local checkout, add this to <code>.cursor/mcp.json</code> or your
        Cursor MCP settings. The process starts in the repository root.
      </p>
      <StaticCodeBlock code={CURSOR_CONFIG} language="json" />

      <h2>Claude Desktop</h2>
      <p>
        Add this to <code>claude_desktop_config.json</code> and use an absolute
        path to the local checkout. Restart Claude after saving the file.
      </p>
      <StaticCodeBlock code={CLAUDE_CONFIG} language="json" />

      <h2>Run it locally</h2>
      <p>
        The repository already includes a docs index, so you can start the
        server right after installing dependencies.
      </p>
      <StaticCodeBlock
        code={`npm install
npm install --prefix packages/docs-mcp
npm run mcp`}
        language="bash"
      />
      <p>
        Rebuilding the index is optional. Run <code>npm run build:index</code>{" "}
        if you want to refresh it from the public docs.
      </p>
      <p>
        After the package is published to npm, the planned command is{" "}
        <code>npx tezos-dev-kit-docs-mcp</code>. Until then, run it from this
        repository. Source: <a href={REPO_URL}>{REPO_URL}</a>
      </p>
    </main>
  );
}
