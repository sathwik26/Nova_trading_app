import DepositCard from "@/components/deposit/DepositCard";
import DepositInstructions from "@/components/deposit/DepositInstructions";

export default function DepositPage() {
    return (
        <main className="space-y-8">

            <DepositCard />

            <DepositInstructions />

        </main>
    );
}