"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  amount: string;
  setAmount: (value: string) => void;
  balance?: number;
  symbol: string;
}

export default function AmountInput({
  amount,
  setAmount,
  balance,
  symbol,
}: Props) {
  return (
    <div className="space-y-3">

      <div className="flex justify-between text-sm text-zinc-400">
        <span>You Pay</span>

        <span>
          Balance: {balance?.toFixed(4) ?? "0.0000"} {symbol}
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-zinc-800/40 p-4">

        <div className="flex items-center justify-between">

          <Input
            value={amount}
            onChange={(e) => {
                const value = e.target.value;

                if (/^\d*\.?\d*$/.test(value)) {
                    setAmount(value);
                }
            }}
            className="border-0 bg-transparent text-3xl font-bold shadow-none"
          />

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              if (balance) {
                setAmount(balance.toString());
              }
            }}
          >
            MAX
          </Button>

        </div>

        <div className="mt-3 text-zinc-400">
          {symbol}
        </div>

      </div>

    </div>
  );
}