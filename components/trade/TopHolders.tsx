"use client";

import { useHolders } from "@/hooks/useHolders";

interface Props {
  address: string;
}

export default function TopHolders({ address }: Props) {
  const { data, isLoading } = useHolders(address);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
        Loading holders...
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Top Holders
      </h2>

      <div className="space-y-3">

        {data?.slice(0, 10).map((holder: any) => (
          <div
            key={holder.owner}
            className="flex justify-between rounded-lg bg-zinc-800/40 p-3"
          >
            <span>
              {holder.owner.slice(0, 6)}...
              {holder.owner.slice(-4)}
            </span>

            <span>
              {Number(holder.uiAmount ?? 0).toLocaleString()}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}