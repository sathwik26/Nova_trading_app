"use client";

import { useQuery } from "@tanstack/react-query";
import { PublicKey } from "@solana/web3.js";
import { connection } from "@/services/solana";

export function useSolBalance(address?: string) {
  return useQuery({
    queryKey: ["sol-balance", address],

    enabled: !!address,

    queryFn: async () => {
      try {
        console.log("Fetching balance for:", address);

        const lamports = await connection.getBalance(
          new PublicKey(address!)
        );

        console.log("Lamports:", lamports);

        return lamports / 1_000_000_000;
      } catch (err) {
        console.error("Balance Error:", err);
        return 0;
      }
    },
  });
}