"use client";

import { useMutation } from "@tanstack/react-query";

import { getSwapTransaction } from "@/services/jupiterSwap";

export function useSwap() {
  return useMutation({
    mutationFn: ({
      quote,
      publicKey,
    }: {
      quote: any;
      publicKey: string;
    }) =>
      getSwapTransaction(
        quote,
        publicKey
      ),
  });
}