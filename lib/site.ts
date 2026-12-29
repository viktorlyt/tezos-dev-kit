export const REPO_URL = "https://github.com/viktorlyt/tezos-dev-kit";

export const LIVE_DEMO_URL = "https://tezos-dev-kit.vercel.app/";

export const SITE_NAME = "tezos-dev-kit";

export const SITE_DESCRIPTION =
  "A small open-source kit that helps TypeScript and Next.js developers start building on Etherlink and Tezos.";

export const NAV_LINKS = [
  { href: "/tutorial", label: "Tutorial" },
  { href: "/demo", label: "Demo" },
  { href: "/mcp", label: "MCP" },
  { href: "/about", label: "About" },
] as const;

export const ETHERLINK_DOCS = {
  home: "https://docs.etherlink.com/",
  gettingStarted: "https://docs.etherlink.com/evm/getting-started",
  wallet: "https://docs.etherlink.com/evm/get-started/using-your-wallet",
  network: "https://docs.etherlink.com/evm/get-started/network-information",
  information: "https://docs.etherlink.com/evm/developing/information",
  transactions: "https://docs.etherlink.com/evm/developing/transactions",
  endpoints: "https://docs.etherlink.com/evm/developing/endpoint-support",
  faucet: "https://docs.etherlink.com/evm/get-started/getting-testnet-tokens",
  toolkits: "https://docs.etherlink.com/evm/developing/development-toolkits",
  deploying: "https://docs.etherlink.com/evm/developing/deploying-contracts",
} as const;

export const TEZOS_DOCS = {
  home: "https://docs.tezos.com/",
  taquito: "https://docs.tezos.com/dApps/taquito",
  wallets: "https://docs.tezos.com/dApps/wallets",
  firstApp: "https://docs.tezos.com/tutorials/build-your-first-app",
  information: "https://docs.tezos.com/developing/information",
  testnets: "https://docs.tezos.com/developing/testnets",
  chatbot: "https://docs.tezos.com/overview/chatbot",
} as const;

export const SHADOWNET = {
  chainId: 127823,
  rpcUrl: "https://node.shadownet.etherlink.com",
  explorer: "https://shadownet.explorer.etherlink.com",
  faucet: "https://shadownet.faucet.etherlink.com/",
} as const;

export const SAMPLE_ERC20 = {
  address: "0xb4cB11018194D60B452CAF92a4A656A99E7D0145",
  name: "MyToken",
  symbol: "MTK",
  decimals: 18,
} as const;
