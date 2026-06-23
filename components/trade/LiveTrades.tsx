"use client";

import { useTrades } from "@/hooks/useTrades";

interface Props {
  address: string;
}

export default function LiveTrades({ address }: Props) {
  const { data, isLoading } = useTrades(address);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
        Loading trades...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Live Trades
      </h2>

      <div className="space-y-3">

        {data?.slice(0,10).map((trade:any,index:number)=>(
          <div
            key={`${trade.txHash}-${index}`}
            className="flex justify-between rounded-lg bg-zinc-800/40 p-3"
          >
            <span
              className={
                trade.side === "buy"
                  ? "text-green-400"
                  : "text-red-400"
              }
            >
              {trade.side?.toUpperCase()}
            </span>

            <span>
              {Number(trade.amount ?? 0).toFixed(2)}
            </span>

            <span>
              ${Number(trade.price ?? 0).toFixed(6)}
            </span>

          </div>
        ))}

      </div>
    </div>
  );
}