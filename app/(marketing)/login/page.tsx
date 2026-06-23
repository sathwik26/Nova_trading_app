"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { usePrivy } from "@privy-io/react-auth";
import { useWallets } from "@privy-io/react-auth/solana";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LoginPage() {
    const {
        login,
        ready,
        authenticated,
    } = usePrivy();

    const { wallets } = useWallets();

    const router = useRouter();

    useEffect(() => {

        console.log({
            ready,
            authenticated,
            wallets,
        });

        if (
            ready &&
            authenticated &&
            wallets.length > 0
        ) {
            console.log("Redirecting...");

            router.replace("/dashboard");
        }

    }, [
        ready,
        authenticated,
        wallets,
        router,
    ]);

    if (!ready) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-black text-white">
                Loading...
            </main>
        );
    }

    if (authenticated && wallets.length === 0) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-black text-white">
                Creating your wallet...
            </main>
        );
    }

    if (authenticated) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-black text-white">
                Redirecting...
            </main>
        );
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#09090B]">
            <div className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-10">

                <h1 className="text-4xl font-bold text-white">
                    Welcome to Nova
                </h1>

                <p className="mt-3 text-zinc-400">
                    Trade Solana tokens with live market data.
                </p>

                <Button
                    onClick={async () => {
                        console.log("Starting login...");

                        try {
                            await login();

                            console.log("login() returned");
                        } catch (e) {
                            console.error(e);
                        }
                    }}
                    className="mt-10 h-12 w-full bg-violet-600 hover:bg-violet-500"
                >
                    Continue
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="mt-6 text-center text-sm text-zinc-500">
                    Google • Wallet
                </p>

            </div>
        </main>
    );
}