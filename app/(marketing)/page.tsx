import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#09090B]">

      <div className="text-center">

        <h1 className="text-7xl font-black text-white">
          NOVA
        </h1>

        <p className="mt-6 text-xl text-zinc-400">
          Trade Faster.
          <br />
          Powered by Solana.
        </p>

        <div className="mt-12 flex justify-center gap-4">

          <Link href="/login">

            <Button className="bg-violet-600 hover:bg-violet-500">
              Get Started
            </Button>

          </Link>

          <Link href="/dashboard">

            <Button variant="outline">
              Demo
            </Button>

          </Link>

        </div>

      </div>

    </main>
  );
}