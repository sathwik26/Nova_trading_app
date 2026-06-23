"use client";

import { useToken } from "@/hooks/useToken";

interface Props {
  address: string;
}

export default function AboutToken({ address }: Props) {
  const { data } = useToken(address);

  if (!data) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        About Token
      </h2>

      <div className="space-y-2 text-sm">

        <div>
          <strong>Name:</strong> {data.name}
        </div>

        <div>
          <strong>Symbol:</strong> {data.symbol}
        </div>

        <div>
          <strong>Decimals:</strong> {data.decimals}
        </div>

        <div className="break-all">
          <strong>Mint:</strong> {address}
        </div>

      </div>

    </div>
  );
}