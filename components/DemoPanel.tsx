"use client";

import { useEffect, useState } from "react";
import { createPublicClient, http } from "viem";
import { etherlinkShadownetTestnet } from "viem/chains";
import {
  useConnect,
  useConnection,
  useDisconnect,
  useSwitchChain,
} from "wagmi";
import { injected } from "wagmi/connectors";
import { SHADOWNET } from "@/lib/site";

type RpcState =
  | { status: "loading" }
  | { status: "ok"; chainId: number; blockNumber: string }
  | { status: "error"; message: string };

const publicClient = createPublicClient({
  chain: etherlinkShadownetTestnet,
  transport: http(SHADOWNET.rpcUrl),
});

export function DemoPanel() {
  const [rpc, setRpc] = useState<RpcState>({ status: "loading" });
  const connection = useConnection();
  const connect = useConnect();
  const disconnect = useDisconnect();
  const switchChain = useSwitchChain();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [chainId, blockNumber] = await Promise.all([
          publicClient.getChainId(),
          publicClient.getBlockNumber(),
        ]);
        if (!cancelled) {
          setRpc({
            status: "ok",
            chainId,
            blockNumber: blockNumber.toString(),
          });
        }
      } catch (error) {
        if (!cancelled) {
          const message =
            error instanceof Error
              ? error.message
              : "The public Etherlink Shadownet RPC did not respond.";
          setRpc({
            status: "error",
            message: `Could not read Etherlink Shadownet. ${message}`,
          });
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-3xl border border-line bg-panel/80 p-6">
        <h2 className="font-serif text-2xl">Public RPC read</h2>
        <p className="mt-2 text-muted">
          These values come from {SHADOWNET.rpcUrl}. No wallet or funds are
          required.
        </p>
        {rpc.status === "loading" ? (
          <p className="mt-6 text-muted">Reading Shadownet…</p>
        ) : null}
        {rpc.status === "error" ? (
          <p className="mt-6 rounded-2xl border border-danger/40 bg-danger/10 p-4 text-danger">
            {rpc.message}
          </p>
        ) : null}
        {rpc.status === "ok" ? (
          <dl className="mt-6 grid gap-4">
            <div>
              <dt className="text-sm uppercase tracking-[0.16em] text-muted">
                Chain id
              </dt>
              <dd className="font-mono text-3xl text-teal">{rpc.chainId}</dd>
            </div>
            <div>
              <dt className="text-sm uppercase tracking-[0.16em] text-muted">
                Latest block
              </dt>
              <dd className="font-mono text-3xl text-sand">{rpc.blockNumber}</dd>
            </div>
          </dl>
        ) : null}
      </section>

      <section className="rounded-3xl border border-line bg-panel/80 p-6">
        <h2 className="font-serif text-2xl">Browser wallet</h2>
        <p className="mt-2 text-muted">
          Connect an injected EVM wallet and switch it to Etherlink Shadownet.
          This demo does not send a transaction.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          {connection.status === "connected" ? (
            <>
              <p className="break-all font-mono text-sm text-sand">
                {connection.address}
              </p>
              <p className="text-muted">
                Wallet chain id: {connection.chainId ?? "unknown"}
              </p>
              {connection.chainId !== SHADOWNET.chainId ? (
                <button
                  type="button"
                  className="rounded-full bg-teal px-4 py-2 font-medium text-ink"
                  onClick={() =>
                    switchChain.mutate({ chainId: SHADOWNET.chainId })
                  }
                >
                  Switch to Shadownet
                </button>
              ) : (
                <p className="text-ok">Wallet is on Etherlink Shadownet.</p>
              )}
              {switchChain.error ? (
                <p className="text-danger">{switchChain.error.message}</p>
              ) : null}
              <button
                type="button"
                className="rounded-full border border-line px-4 py-2"
                onClick={() => disconnect.mutate()}
              >
                Disconnect
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="rounded-full bg-teal px-4 py-2 font-medium text-ink"
                onClick={() => connect.mutate({ connector: injected() })}
              >
                Connect wallet
              </button>
              {connect.error ? (
                <p className="text-danger">{connect.error.message}</p>
              ) : null}
              <p className="text-sm text-muted">
                If no wallet is installed, the button will show the wallet
                error instead of crashing the page.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
