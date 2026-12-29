import type { Metadata } from "next";
import { DemoPanel } from "@/components/DemoPanel";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Demo",
};

export default function DemoPage() {
  return (
    <main className="site-shell py-12">
      <p className="mb-3 text-sm uppercase tracking-[0.18em] text-teal">
        Live Etherlink demo
      </p>
      <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
        Read Shadownet, then connect a wallet
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
        This page reads the Etherlink Shadownet chain id and latest block number
        from the public RPC, then lets you connect a browser wallet and switch
        to Shadownet. It does not send a transaction or require funds.
      </p>
      <div className="mt-8">
        <Providers>
          <DemoPanel />
        </Providers>
      </div>
    </main>
  );
}
