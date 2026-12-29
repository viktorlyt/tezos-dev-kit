#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { readPage, searchDocs } from "./tools.js";

const server = new McpServer({
  name: "tezos-dev-kit-docs-mcp",
  version: "0.1.0",
});

server.registerTool(
  "search_docs",
  {
    title: "Search docs",
    description:
      "Search the public Tezos and Etherlink developer docs. Returns matching sections with title, snippet, and source URL.",
    inputSchema: {
      query: z.string().describe("Search query"),
      source: z
        .enum(["tezos", "etherlink"])
        .optional()
        .describe("Optional source filter"),
    },
  },
  async ({ query, source }) => searchDocs(query, source),
);

server.registerTool(
  "read_page",
  {
    title: "Read page",
    description:
      "Read the text of one indexed Tezos or Etherlink docs page. Rejects URLs outside the indexed docs.",
    inputSchema: {
      url: z.string().describe("Indexed documentation URL"),
    },
  },
  async ({ url }) => readPage(url),
);

const transport = new StdioServerTransport();
await server.connect(transport);
