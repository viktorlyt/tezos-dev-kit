# tezos-dev-kit-docs-mcp

Read-only MCP server for the public Tezos and Etherlink developer docs.

This proof of concept runs locally over stdio. It is not hosted on Vercel.

```bash
npm install
npm run build:index
npm start
```

Tools:

- `search_docs(query, source?)`
- `read_page(url)`

Every successful result includes the source URL. URLs outside `docs.tezos.com` and `docs.etherlink.com` are rejected.
