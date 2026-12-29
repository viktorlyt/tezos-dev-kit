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
  | { status: "error" };

const publicClient = createPublicClient({
  chain: etherlinkShadownetTestnet,
  transport: http(SHADOWNET.rpcUrl, { retryCount: 1, timeout: 8_000 }),
});

function walletErrorMessage(error: unknown, fallback: string): string {
  let current: unknown = error;
  for (let depth = 0; current && depth < 6; depth += 1) {
    const { name, code, message, cause } = current as {
      name?: string;
      code?: number;
      message?: string;
      cause?: unknown;
    };
    if (
      name === "ProviderNotFoundError" ||
      /provider not found/i.test(message ?? "")
    ) {
      return "No browser wallet found. Install an EVM wallet such as MetaMask or Rabby, then try again.";
    }
    if (
      name === "UserRejectedRequestError" ||
      code === 4001 ||
      /user rejected|user denied|rejected the request/i.test(message ?? "")
    ) {
      return "You cancelled the request in your wallet. Try again whenever you are ready.";
    }
    current = cause;
  }
  return fallback;
}

function ErrorMessage({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-2xl border border-danger/40 bg-danger/10 p-4">
      <p role="alert" className="text-danger">
        {message}
      </p>
      <button
        type="button"
        className="mt-3 rounded-full border border-danger/40 px-4 py-1.5 text-sm text-text hover:border-danger"
        onClick={onRetry}
      >
        Try again
      </button>
    </div>
  );
}

export function DemoPanel() {
  const [rpc, setRpc] = useState<RpcState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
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
      } catch {
        if (!cancelled) {
          setRpc({ status: "error" });
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  function retryRpc() {
    setRpc({ status: "loading" });
    setAttempt((value) => value + 1);
  }

  function connectWallet() {
    connect.mutate({ connector: injected() });
  }

  function switchToShadownet() {
    switchChain.mutate({ chainId: SHADOWNET.chainId });
  }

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
          <div className="mt-6">
            <ErrorMessage
              message="Could not read Etherlink Shadownet. The public RPC did not respond. Try again in a moment."
              onRetry={retryRpc}
            />
          </div>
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
                  onClick={switchToShadownet}
                >
                  Switch to Shadownet
                </button>
              ) : (
                <p className="text-ok">Wallet is on Etherlink Shadownet.</p>
              )}
              {switchChain.error ? (
                <ErrorMessage
                  message={walletErrorMessage(
                    switchChain.error,
                    "Could not switch to Etherlink Shadownet. Check your wallet and try again.",
                  )}
                  onRetry={switchToShadownet}
                />
              ) : null}
              <button
                type="button"
                className="rounded-full border border-line px-4 py-2"
                onClick={() => disconnect.mutate()}
              >
                Disconnect
              </button>
              {disconnect.error ? (
                <ErrorMessage
                  message={walletErrorMessage(
                    disconnect.error,
                    "Could not disconnect your wallet. Try again.",
                  )}
                  onRetry={() => disconnect.mutate()}
                />
              ) : null}
            </>
          ) : (
            <>
              <button
                type="button"
                className="rounded-full bg-teal px-4 py-2 font-medium text-ink"
                onClick={connectWallet}
              >
                Connect wallet
              </button>
              {connect.error ? (
                <ErrorMessage
                  message={walletErrorMessage(
                    connect.error,
                    "Could not connect to your wallet. Check that it is unlocked and try again.",
                  )}
                  onRetry={connectWallet}
                />
              ) : null}
              <p className="text-sm text-muted">
                You will need an EVM wallet extension in this browser, such as
                MetaMask or Rabby.
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
