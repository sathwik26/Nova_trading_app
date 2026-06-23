import PortfolioOverview from "@/components/dashboard/PortfolioOverview";
import NetWorthChart from "@/components/dashboard/NetWorthChart";
import TrendingTable from "@/components/market/TrendingTable";
import RecentActivity from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <main className="space-y-8">

      <PortfolioOverview />

      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-8">

          <NetWorthChart />

        </div>

        <div className="col-span-4">

          <RecentActivity />

        </div>

      </div>

      <TrendingTable limit={5} />

    </main>
  );
}