# Etherlink Next.js starter

Next.js + wagmi + viem starter configured for Etherlink Mainnet and Etherlink Shadownet.

## Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Connect an injected EVM wallet and switch to Shadownet.

## Deploy the counter

Use a throwaway test wallet that holds only Shadownet funds. Never put the private key of a wallet with real funds in this project.

1. Get Shadownet XTZ for that wallet from https://shadownet.faucet.etherlink.com/
2. Create a `.env` file from the example and replace the `ETHERLINK_PRIVATE_KEY` placeholder with the throwaway wallet's private key. `.env` is git-ignored.

```bash
cp .env.example .env
```

3. Compile and deploy the counter.

```bash
npm run compile
npm run deploy:shadownet
```

4. Put the deployed address in `.env`:

```bash
NEXT_PUBLIC_COUNTER_ADDRESS=0xYourCounterAddress
```

5. Restart `npm run dev`. The page can read `count` and send `increment`. The count refreshes after the transaction is confirmed.

Network values come from https://docs.etherlink.com/evm/get-started/network-information. Hardhat settings follow https://docs.etherlink.com/evm/developing/development-toolkits. Solidity is pinned to 0.8.24, the version listed on the Etherlink deploying-contracts page.
