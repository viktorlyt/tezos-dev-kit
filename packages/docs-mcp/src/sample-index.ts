import type { DocsIndex } from "./types.js";

export const SAMPLE_INDEX: DocsIndex = {
  generatedAt: "sample",
  sample: true,
  pages: [
    {
      url: "https://docs.etherlink.com/evm/get-started/network-information",
      title: "Network information (EVM)",
      source: "etherlink",
      text: "Etherlink Shadownet Testnet uses chain ID 127823 and the public RPC endpoint https://node.shadownet.etherlink.com. Etherlink Mainnet uses chain ID 42793 and https://node.mainnet.etherlink.com. The native currency symbol is XTZ.",
    },
    {
      url: "https://docs.etherlink.com/evm/get-started/using-your-wallet",
      title: "Using your wallet",
      source: "etherlink",
      text: "You can connect any wallet that supports custom EVM networks, including MetaMask, Rabby, Coinbase Wallet, and Temple. To connect manually, use the parameters in Network information.",
    },
    {
      url: "https://docs.tezos.com/dApps/taquito",
      title: "Taquito dApp SDK for TypeScript",
      source: "tezos",
      text: "Taquito is a TypeScript library that dApp developers can use to get information about Tezos and submit transactions. Connect Taquito to the public Shadownet node at https://rpc.shadownet.teztnets.com with TezosToolkit.",
    },
  ],
  sections: [
    {
      id: "sample-etherlink-network",
      source: "etherlink",
      title: "Network information (EVM)",
      heading: "Etherlink Shadownet Testnet",
      url: "https://docs.etherlink.com/evm/get-started/network-information",
      text: "Etherlink Shadownet Testnet uses chain ID 127823 and the public RPC endpoint https://node.shadownet.etherlink.com. The native currency symbol is XTZ.",
    },
    {
      id: "sample-etherlink-wallet",
      source: "etherlink",
      title: "Using your wallet",
      heading: "Which wallets can I use?",
      url: "https://docs.etherlink.com/evm/get-started/using-your-wallet",
      text: "You can connect any wallet that supports custom EVM networks, including MetaMask, Rabby, Coinbase Wallet, and Temple.",
    },
    {
      id: "sample-tezos-taquito",
      source: "tezos",
      title: "Taquito dApp SDK for TypeScript",
      heading: "Taquito configuration",
      url: "https://docs.tezos.com/dApps/taquito",
      text: "Create an instance of TezosToolkit and pass the URL of the node. For example, this code uses the public Shadownet node at https://rpc.shadownet.teztnets.com.",
    },
  ],
};
