"use client";

import { useQuery } from "@tanstack/react-query";
import { getTokenTrades } from "@/services/birdeye";

export function useTrades(address: string) {
  return useQuery({
    queryKey: ["trades", address],
    queryFn: async () => {
      const response = await getTokenTrades(address);
      return response.data.items;
    },
    enabled: !!address,
    staleTime: 15000,
  });
}