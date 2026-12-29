# Etherlink Next.js starter

Next.js + wagmi + viem starter configured for Etherlink Mainnet and Etherlink Shadownet.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Connect an injected EVM wallet and switch to Shadownet.

## Deploy the counter

1. Get Shadownet XTZ from https://shadownet.faucet.etherlink.com/
2. Export a funded private key. Do not commit it.

```bash
export ETHERLINK_PRIVATE_KEY=0xyourkey
npm run compile
npm run deploy:shadownet
```

3. Put the deployed address in `.env.local`:

```bash
NEXT_PUBLIC_COUNTER_ADDRESS=0xYourCounterAddress
```

4. Restart `npm run dev`. The page can read `count` and send `increment`.

Network values come from https://docs.etherlink.com/evm/get-started/network-information. Hardhat settings follow https://docs.etherlink.com/evm/developing/development-toolkits. Solidity is pinned to 0.8.24, the version listed on the Etherlink deploying-contracts page.
