"use client";

import Image from "next/image";
import { useToken } from "@/hooks/useToken";

interface Props {
  address: string;
}

export default function TokenHeader({
  address,
}: Props) {
  const { data, isLoading } = useToken(address);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">
        Loading token...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl border border-red-500/20 bg-zinc-900 p-6">
        Failed to load token.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <Image
            src={data.logoURI}
            alt={data.symbol}
            width={60}
            height={60}
            className="rounded-full"
          />

          <div>

            <h1 className="text-4xl font-bold">
              {data.symbol}
            </h1>

            <p className="text-zinc-400">
              {data.name}
            </p>

            <p className="mt-2 break-all text-xs text-zinc-500">
              {address}
            </p>

          </div>

        </div>

        <div className="text-right">
          console.log(data.logoURI),

          <div className="text-4xl font-bold">

            ${Number(data.price).toFixed(6)}

          </div>

          <div
            className={
              Number(data.priceChange24hPercent ?? 0) >= 0
                ? "text-green-400"
                : "text-red-400"
            }
          >
            {Number(
              data.priceChange24hPercent ?? 0
            ).toFixed(2)}
            %
          </div>

        </div>

      </div>

    </div>
  );
}