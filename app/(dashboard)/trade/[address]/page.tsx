import TokenHeader from "@/components/trade/TokenHeader";
import TradingChart from "@/components/trade/TradingChart";
import TradePanel from "@/components/trade/TradePanel";
import TokenStats from "@/components/trade/TokenStats";
import LiveTrades from "@/components/trade/LiveTrades";
import TopHolders from "@/components/trade/TopHolders";
import AboutToken from "@/components/trade/AboutToken";

interface Props {
  params: Promise<{
    address: string;
  }>;
}

export default async function TradePage({
  params,
}: Props) {
  const { address } = await params;

  return (
    <main className="space-y-8">

      <TokenHeader address={address} />

      <div className="grid grid-cols-12 gap-6">

          <div className="col-span-8">
              <TradingChart />
          </div>

          <div className="col-span-4">
              <TradePanel tokenAddress={address} />
          </div>

      </div>

      <div className="grid grid-cols-2 gap-6">

        <TokenStats address={address} />

        <LiveTrades address={address} />

      </div>

      <div className="grid grid-cols-2 gap-6">

        <TopHolders address={address} />

        <AboutToken address={address} />

      </div>

    </main>
  );
}