export const TUTORIALS = [
  {
    slug: "etherlink-setup",
    href: "/tutorial/etherlink-setup",
    title: "Set up a Next.js app for Etherlink",
    summary: "Create a Next.js app and configure wagmi and viem for Etherlink.",
    docsUrl: "https://docs.etherlink.com/evm/getting-started",
  },
  {
    slug: "connect-wallet",
    href: "/tutorial/connect-wallet",
    title: "Connect a wallet",
    summary: "Connect an EVM wallet and switch it to Etherlink Shadownet.",
    docsUrl: "https://docs.etherlink.com/evm/get-started/using-your-wallet",
  },
  {
    slug: "read-contract",
    href: "/tutorial/read-contract",
    title: "Read a contract",
    summary: "Read chain data and a public ERC-20 contract with viem.",
    docsUrl: "https://docs.etherlink.com/evm/developing/transactions",
  },
  {
    slug: "send-transaction",
    href: "/tutorial/send-transaction",
    title: "Send a transaction on Shadownet",
    summary: "Send a small XTZ transfer from a connected wallet on Shadownet.",
    docsUrl: "https://docs.etherlink.com/evm/developing/transactions",
  },
  {
    slug: "tezos-taquito",
    href: "/tutorial/tezos-taquito",
    title: "Tezos L1 with Taquito (short)",
    summary: "Read the Tezos L1 head block level with Taquito.",
    docsUrl: "https://docs.tezos.com/dApps/taquito",
  },
] as const;

export type Tutorial = (typeof TUTORIALS)[number];
