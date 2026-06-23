"use client";

import { useQuery } from "@tanstack/react-query";
import { getTokenHolders } from "@/services/birdeye";

export function useHolders(address: string) {
  return useQuery({
    queryKey: ["holders", address],
    queryFn: async () => {
      const response = await getTokenHolders(address);
      return response.data.items;
    },
    enabled: !!address,
    staleTime: 60000,
  });
}