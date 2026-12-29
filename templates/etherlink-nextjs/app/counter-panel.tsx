"use client";

import { useEffect } from "react";
import {
  useConnect,
  useConnection,
  useDisconnect,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { injected } from "wagmi/connectors";
import { counterAbi, counterAddress } from "@/lib/counter";

const SHADOWNET_CHAIN_ID = 127823;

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

export function CounterPanel() {
  const connection = useConnection();
  const connect = useConnect();
  const disconnect = useDisconnect();
  const switchChain = useSwitchChain();
  const write = useWriteContract();
  const count = useReadContract({
    address: counterAddress,
    abi: counterAbi,
    functionName: "count",
    chainId: SHADOWNET_CHAIN_ID,
    query: { enabled: Boolean(counterAddress) },
  });
  const receipt = useWaitForTransactionReceipt({
    hash: write.data,
    chainId: SHADOWNET_CHAIN_ID,
  });
  const { refetch } = count;

  useEffect(() => {
    if (receipt.isSuccess) {
      void refetch();
    }
  }, [receipt.isSuccess, refetch]);

  return (
    <main style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 640 }}>
      <h1>Etherlink counter starter</h1>
      <p>
        Configured for Etherlink Mainnet and Shadownet. The counter read uses
        Shadownet.
      </p>

      {connection.status === "connected" ? (
        <div>
          <p>Connected: {connection.address}</p>
          <p>Chain id: {connection.chainId}</p>
          {connection.chainId !== SHADOWNET_CHAIN_ID ? (
            <button
              type="button"
              onClick={() => switchChain.mutate({ chainId: SHADOWNET_CHAIN_ID })}
            >
              Switch to Shadownet
            </button>
          ) : null}
          {switchChain.error ? (
            <p role="alert">
              {walletErrorMessage(
                switchChain.error,
                "Could not switch to Etherlink Shadownet. Check your wallet and try again.",
              )}
            </p>
          ) : null}
          <button type="button" onClick={() => disconnect.mutate()}>
            Disconnect
          </button>
        </div>
      ) : (
        <div>
          <button
            type="button"
            onClick={() => connect.mutate({ connector: injected() })}
          >
            Connect wallet
          </button>
          {connect.error ? (
            <p role="alert">
              {walletErrorMessage(
                connect.error,
                "Could not connect to your wallet. Check that it is unlocked and try again.",
              )}
            </p>
          ) : null}
        </div>
      )}

      <section style={{ marginTop: 24 }}>
        <h2>Counter</h2>
        {counterAddress ? (
          <>
            <p>Address: {counterAddress}</p>
            <p>
              Count:{" "}
              {count.isError
                ? "Could not read the counter."
                : (count.data?.toString() ?? "Loading…")}
            </p>
            <button
              type="button"
              disabled={
                connection.status !== "connected" ||
                write.isPending ||
                receipt.isLoading
              }
              onClick={() => {
                if (!counterAddress) {
                  return;
                }
                write.mutate({
                  address: counterAddress,
                  abi: counterAbi,
                  functionName: "increment",
                  chainId: SHADOWNET_CHAIN_ID,
                });
              }}
            >
              Increment
            </button>
            {receipt.isLoading ? <p>Waiting for confirmation…</p> : null}
            {write.error ? (
              <p role="alert">
                {("shortMessage" in write.error && write.error.shortMessage) ||
                  write.error.message}
              </p>
            ) : null}
            {receipt.error ? (
              <p role="alert">
                {("shortMessage" in receipt.error &&
                  receipt.error.shortMessage) ||
                  receipt.error.message}
              </p>
            ) : null}
          </>
        ) : (
          <p>
            Deploy <code>contracts/Counter.sol</code> and set{" "}
            <code>NEXT_PUBLIC_COUNTER_ADDRESS</code>.
          </p>
        )}
      </section>
    </main>
  );
}
