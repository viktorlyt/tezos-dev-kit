import { createConfig, http } from "wagmi";
import { injected } from "wagmi/connectors";
import { etherlink, etherlinkShadownetTestnet } from "wagmi/chains";

export const wagmiConfig = createConfig({
  chains: [etherlinkShadownetTestnet, etherlink],
  connectors: [injected()],
  ssr: true,
  transports: {
    [etherlinkShadownetTestnet.id]: http(),
    [etherlink.id]: http(),
  },
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
