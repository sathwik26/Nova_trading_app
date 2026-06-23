"use client";

import { usePrivy } from "@privy-io/react-auth";

import StatCard from "./StatCard";

import { usePortfolio } from "@/hooks/usePortfolio";

export default function PortfolioOverview() {

  const { user } = usePrivy();

  const wallet = user?.linkedAccounts.find(
    (account: any) =>
      account.type === "wallet" &&
      account.chainType === "solana"
  )as any;

  const { data } = usePortfolio(wallet?.address);

  const totalValue =
    data?.totalUsd ?? 0;

  const tokenCount =
    data?.items?.length ?? 0;

  return (

    <section className="grid lg:grid-cols-4 gap-5">

      <StatCard
        title="Portfolio Value"
        value={`$${Number(totalValue).toFixed(2)}`}
        change="Live"
      />

      <StatCard
        title="Today's Profit"
        value="Coming Soon"
        change="-"
      />

      <StatCard
        title="Assets"
        value={String(tokenCount)}
        change="Live"
      />

      <StatCard
        title="Wallet"
        value={
          wallet?.address
            ? wallet.address.slice(0, 6) +
              "..." +
              wallet.address.slice(-4)
            : "--"
        }
        change="Connected"
      />

    </section>

  );
}