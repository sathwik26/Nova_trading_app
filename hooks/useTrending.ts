"use client";

import { useQuery } from "@tanstack/react-query";
import { getTrendingTokens } from "@/services/birdeye";

export function useTrending() {
  return useQuery({
    queryKey: ["trending"],
    queryFn: async () => {
      const response = await getTrendingTokens();
      return response.data.tokens;
    },
    staleTime: 30000,
  });
}