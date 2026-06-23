"use client";

import { formatAmount } from "@/utils/formatAmount";
import { formatNumber } from "@/utils/formatNumber";


interface Props {
  quote: any;
}

export default function QuoteDetails({
  quote,
}: Props) {
    

  return (

    <div className="space-y-3 rounded-xl bg-zinc-800/40 p-5">

        <div className="flex justify-between">
            <span className="text-zinc-400">
                Expected Output
            </span>

            <span>
                {quote
                    ? formatNumber(Number(quote.outAmount))
                    : "--"}
            </span>
        </div>

        <div className="flex justify-between">
            <span className="text-zinc-400">
                Price Impact
            </span>

            <span>
                {quote
                    ? `${(
                        Number(quote.priceImpactPct) * 100
                    ).toFixed(2)}%`
                    : "--"}
            </span>
        </div>

        <div className="flex justify-between">
            <span className="text-zinc-400">
                Route
            </span>

            <span>
                {quote?.routePlan?.length
                    ? `${quote.routePlan.length} Hop`
                    : "--"}
            </span>
        </div>

        <div className="flex justify-between">
            <span className="text-zinc-400">
                Minimum Received
            </span>

            <span>
                {quote
                    ? formatNumber(Number(
                        quote.otherAmountThreshold
                    )).toLocaleString()
                    : "--"}
            </span>
        </div>

        <div className="flex justify-between">
            <span className="text-zinc-400">
                Slippage
            </span>

            <span>
                0.50%
            </span>
        </div>

    </div>

  );
}