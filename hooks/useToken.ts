"use client";

import { useQuery } from "@tanstack/react-query";
import { getTokenOverview } from "@/services/birdeye";

export function useToken(address: string) {
  return useQuery({
    queryKey: ["token", address],
    queryFn: async () => {
      const response = await getTokenOverview(address);
      return response.data;
    },
    enabled: !!address,
    staleTime: 30000,
  });
}