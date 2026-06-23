"use client";

import { useQuery } from "@tanstack/react-query";

import { getWalletPortfolio } from "@/services/birdeye";

export function usePortfolio(
    wallet?: string
) {

    return useQuery({

        queryKey: [
            "portfolio",
            wallet,
        ],

        enabled: !!wallet,

        queryFn: () =>
            getWalletPortfolio(
                wallet!
            ),

        staleTime: 10000,

    });

}