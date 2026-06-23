"use client";

import { useState } from "react";
import { usePrivy } from "@privy-io/react-auth";

import WalletSelector from "./WalletSelector";
import DepositQR from "./DepositQR";
import CopyButton from "./CopyButton";
import { useSolBalance } from "@/hooks/useSolBalance";
export default function DepositCard() {

    const { user } = usePrivy();

    const [chain, setChain] =
        useState<"solana" | "ethereum">("solana");

    const wallet = user?.linkedAccounts.find(
        (account: any) =>
            account.type === "wallet" &&
            account.chainType === chain
    )as any;
    const { data: balance } = useSolBalance(
        chain === "solana"
            ? wallet?.address
            : undefined
    );
    console.log(wallet, balance);
    
    
    return (
        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-8">

            <h1 className="text-3xl font-bold">
                Deposit Assets
            </h1>

            <div className="mt-8">

                <WalletSelector
                    chain={chain}
                    setChain={setChain}
                />

            </div>

            <div className="mt-10 flex flex-col lg:flex-row gap-10 items-center">

                <DepositQR
                    address={wallet?.address ?? ""}
                />

                <div className="flex-1">

                    <p className="text-zinc-400 mb-3">
                        Deposit Address
                    </p>

                    <div className="flex gap-3">

                        <input
                            readOnly
                            value={wallet?.address ?? ""}
                            className="flex-1 rounded-xl bg-zinc-800 p-3"
                        />

                        <CopyButton
                            value={wallet?.address ?? ""}
                        />

                    </div>

                    <div className="mt-8 rounded-xl bg-zinc-800/40 p-5">

                        <p className="text-zinc-400">
                            Wallet Balance
                        </p>

                        <h2 className="mt-2 text-3xl font-bold">
                            {chain === "solana"
                                ? `${balance?.toFixed(4) ?? "0.0000"} SOL`
                                : "—"}
                        </h2>

                    </div>

                </div>

            </div>
        
        </div>
        
    );
    
}
