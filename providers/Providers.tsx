"use client";

import { useState } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { PrivyProvider } from "@privy-io/react-auth";

import { Toaster } from "sonner";

import { PRIVY_APP_ID } from "@/services/privy";
import {
  createSolanaRpc,
  createSolanaRpcSubscriptions,
} from "@solana/kit";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <PrivyProvider
        appId={PRIVY_APP_ID}
        config={{
            appearance: {
            theme: "dark",
            accentColor: "#7C3AED",
        },

        embeddedWallets: {
            ethereum: {
                createOnLogin: "users-without-wallets",
            },
            solana: {
                createOnLogin: "users-without-wallets",
            },
        },

        loginMethods: ["google"],

        solana: {
            rpcs: {
                "solana:mainnet": {
                rpc: createSolanaRpc(
                    "https://api.mainnet-beta.solana.com"
                ),
                rpcSubscriptions:
                    createSolanaRpcSubscriptions(
                    "wss://api.mainnet-beta.solana.com"
                    ),
                },
            },
        },
        }}
    >
      <QueryClientProvider client={queryClient}>
        {children}

        <Toaster
          richColors
          position="top-right"
        />
      </QueryClientProvider>
    </PrivyProvider>
  );
}