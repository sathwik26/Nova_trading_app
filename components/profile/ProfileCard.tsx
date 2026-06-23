"use client";

import { usePrivy } from "@privy-io/react-auth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";


export default function ProfileCard() {
  const { user, logout } = usePrivy();
  const googleAccount :any = user?.linkedAccounts.find(
  (account: any) =>
      account.type?.includes("google")
  );
  const solanaWallet:any= user?.linkedAccounts.find(
    (account: any) =>
      account.type === "wallet" &&
      account.chainType === "solana"
  );

  const ethereumWallet:any = user?.linkedAccounts.find(
    (account: any) =>
      account.type === "wallet" &&
      account.chainType === "ethereum"
  );
    

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">

      <div className="flex items-center gap-5">

        <Avatar size="lg">
            <AvatarFallback>
                {googleAccount?.name
                  ?.split(" ")
                  .map((word: string) => word[0])
                  .join("") ?? "N"}
            </AvatarFallback>
        </Avatar>

        <div>

          <h1 className="text-3xl font-bold">

            {googleAccount?.name ?? "Nova User"}

          </h1>

          <p className="text-zinc-400">

            {googleAccount?.email}

          </p>

        </div>

      </div>

      <div className="mt-8 space-y-3">

        <div>

            <span className="text-zinc-500">
                Solana Wallet
            </span>

            <div className="break-all font-mono mt-1">

                {solanaWallet?.address ??
                    "Not connected"}

            </div>

        </div>

        <div>

            <span className="text-zinc-500">
                Ethereum Wallet
            </span>

            <div className="break-all font-mono mt-1">

                {ethereumWallet?.address ??
                    "Not connected"}

            </div>

        </div>
      </div>

      <Button
        onClick={logout}
        className="mt-8"
        variant="destructive"
      >
        Logout
      </Button>

    </div>
  );
}