export const counterAbi = [
  {
    type: "function",
    name: "count",
    stateMutability: "view",
    inputs: [],
    outputs: [{ type: "uint256" }],
  },
  {
    type: "function",
    name: "increment",
    stateMutability: "nonpayable",
    inputs: [],
    outputs: [],
  },
] as const;

export const counterAddress = process.env.NEXT_PUBLIC_COUNTER_ADDRESS as
  | `0x${string}`
  | undefined;
