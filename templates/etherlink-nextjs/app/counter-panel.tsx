"use client";

import {
  useConnect,
  useConnection,
  useDisconnect,
  useReadContract,
  useSwitchChain,
  useWriteContract,
} from "wagmi";
import { injected } from "wagmi/connectors";
import { counterAbi, counterAddress } from "@/lib/counter";

const SHADOWNET_CHAIN_ID = 127823;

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
          <button type="button" onClick={() => disconnect.mutate()}>
            Disconnect
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => connect.mutate({ connector: injected() })}
        >
          Connect wallet
        </button>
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
              disabled={connection.status !== "connected" || write.isPending}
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
            {write.error ? <p>{write.error.message}</p> : null}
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
