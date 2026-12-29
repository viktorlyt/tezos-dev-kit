import { TezosToolkit } from "@taquito/taquito";

const RPC_URL = "https://rpc.shadownet.teztnets.com";

async function main() {
  const Tezos = new TezosToolkit(RPC_URL);
  const header = await Tezos.rpc.getBlockHeader();
  console.log(`Tezos Shadownet head level: ${header.level}`);
}

main().catch((error) => {
  console.error("Could not read the Tezos L1 head block.");
  console.error(error);
  process.exitCode = 1;
});
