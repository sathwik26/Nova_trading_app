"use client";

import { useToken } from "@/hooks/useToken";

interface Props {
  address: string;
}

export default function TokenStats({ address }: Props) {
  const { data } = useToken(address);

  if (!data) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Token Statistics
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <div className="text-zinc-500">Market Cap</div>
          <div>${Number(data.mc ?? 0).toLocaleString()}</div>
        </div>

        <div>
          <div className="text-zinc-500">Liquidity</div>
          <div>${Number(data.liquidity ?? 0).toLocaleString()}</div>
        </div>

        <div>
          <div className="text-zinc-500">24H Volume</div>
          <div>${Number(data.v24hUSD ?? 0).toLocaleString()}</div>
        </div>

        <div>
          <div className="text-zinc-500">Holders</div>
          <div>{Number(data.holder ?? 0).toLocaleString()}</div>
        </div>

      </div>

    </div>
  );
}