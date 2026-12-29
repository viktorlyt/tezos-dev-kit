# tezos-dev-kit

A small open-source kit that helps TypeScript and Next.js developers start building on Etherlink and Tezos.

Live demo: [https://tezos-dev-kit.vercel.app/](https://tezos-dev-kit.vercel.app/)

Repository: [https://github.com/viktorlyt/tezos-dev-kit](https://github.com/viktorlyt/tezos-dev-kit)

[Grant proposal](docs/proposal.pdf)

## What this proof of concept includes

- A Next.js site with a short tutorial, a read-only Etherlink Shadownet demo, an MCP explainer, and an about page
- `templates/etherlink-nextjs`: Next.js + wagmi + viem, wallet connect, counter read, and counter write
- `templates/tezos-taquito-example`: a TypeScript script that reads the Tezos L1 head block level
- `packages/docs-mcp`: a read-only stdio MCP server that searches the public Tezos and Etherlink docs and always returns the source link

## What is planned

The grant proposal is for turning this proof of concept into a full kit over 6 months:

- A full tutorial path for Etherlink with wagmi and viem
- A full tutorial path for Tezos L1 with Taquito
- Starter examples for minting tokens and NFTs and accepting payments
- An npm release of the docs MCP server

## Run the site locally

No environment variables are required.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site is the Next.js app at the repository root. If Vercel detects more than one project, choose the root Next.js app.

## Run the docs MCP server

The MCP server runs locally over stdio. It is not hosted on Vercel.

```bash
npm install
npm install --prefix packages/docs-mcp
npm run example --prefix packages/docs-mcp
npm run mcp
```

The repository already includes a docs index in `packages/docs-mcp/data/index.json`. Rebuilding it is optional. To refresh it, run `npm run build:index`.

If a refresh fails and a valid live index already exists, the existing index is kept. If there is no usable live index, the build writes a small bundled sample and marks it as sample data.

### Cursor

Add this to `.cursor/mcp.json` in a local checkout:

```json
{
  "mcpServers": {
    "tezos-docs": {
      "command": "npx",
      "args": ["-y", "tsx", "packages/docs-mcp/src/index.ts"]
    }
  }
}
```

### Claude Desktop

Add this to `claude_desktop_config.json` and use an absolute path:

```json
{
  "mcpServers": {
    "tezos-docs": {
      "command": "npx",
      "args": ["-y", "tsx", "/absolute/path/to/tezos-dev-kit/packages/docs-mcp/src/index.ts"]
    }
  }
}
```

## Use the starter templates

Etherlink Next.js starter:

```bash
cd templates/etherlink-nextjs
npm install
npm run dev
```

See [`templates/etherlink-nextjs/README.md`](templates/etherlink-nextjs/README.md) for the counter deploy steps.

Taquito example:

```bash
cd templates/tezos-taquito-example
npm install
npm start
```

## How this sits next to existing tools

Official tutorials on [docs.tezos.com](https://docs.tezos.com/) and [docs.etherlink.com](https://docs.etherlink.com/), the community [Next.js Tezos wallet boilerplate](https://github.com/TheTezosCommunity/nextjs-tezos-wallet-boilerplate), the [docs.tezos.com AI chatbot](https://docs.tezos.com/overview/chatbot), and existing Tezos MCP servers for protocol specs and wallet actions are all useful.

tezos-dev-kit adds matching Next.js paths for Etherlink with wagmi and viem and for Tezos L1 with Taquito, and brings the developer docs into the coding assistant.

## Checks

```bash
npm install
npm install --prefix packages/docs-mcp
npm run typecheck
npm run lint
npm test
npm run build
```

## License

MIT
