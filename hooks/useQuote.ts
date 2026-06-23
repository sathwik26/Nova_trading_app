"use client";

import { useQuery } from "@tanstack/react-query";
import { getQuote } from "@/services/jupiter";

export function useQuote(
  inputMint: string,
  outputMint: string,
  amount: number
) {
  return useQuery({
    queryKey: [
      "quote",
      inputMint,
      outputMint,
      amount,
    ],

    enabled:
      !!inputMint &&
      !!outputMint &&
      amount > 0,

    queryFn: () =>
      getQuote(
        inputMint,
        outputMint,
        amount
      ),
  });
}