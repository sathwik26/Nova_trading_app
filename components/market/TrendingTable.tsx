"use client";

import Image from "next/image";
import Link from "next/link";
import { useTrending } from "@/hooks/useTrending";

interface Props {
  limit?: number;
  search?:string;
}

export default function TrendingTable({ limit,search="" }: Props) {
  const { data, isLoading, error } = useTrending();

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
        Loading market data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-zinc-900/70 p-6">
        Failed to load BirdEye API.
      </div>
    );
  }
  const filtered=data?.filter((token:any)=>{

  return (

  token.symbol
  .toLowerCase()
  .includes(search.toLowerCase())

  ||

  token.name
  .toLowerCase()
  .includes(search.toLowerCase())

  );

  })??[];

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Trending Tokens
      </h2>

      <div className="space-y-4">
        {filtered?.slice(0, limit ?? data.length).map((token: any) => (
          console.log(token.logoURI),
          <Link
            href={`/trade/${token.address}`}
            key={token.address}
            className="block"
          >
            <div className="flex items-center justify-between rounded-xl bg-zinc-800/40 p-4 transition hover:bg-zinc-800 hover:border hover:border-violet-500/40">

              <div className="flex items-center gap-4">

                <Image
                  src={token.logoURI|| "/token-placeholder.png"}
                  alt={token.symbol}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full"
                />

                <div>

                  <div className="font-semibold">
                    {token.symbol}
                  </div>

                  <div className="text-sm text-zinc-400">
                    {token.name}
                  </div>

                </div>

              </div>

              <div className="text-right">

                <div className="font-medium">
                  ${Number(token.price ?? 0).toLocaleString(
                  undefined,
                  {
                  minimumFractionDigits:2,
                  maximumFractionDigits:12
                  }
                  )}
                </div>

                <div
                  className={
                    Number(token.price24hChangePercent ??  0) >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }
                >
                  {Number(
                    token.price24hChangePercent ??
                    token.priceChange24h ??
                    0
                  ).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 6,
                    })}
                  %
                </div>

              </div>

            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}