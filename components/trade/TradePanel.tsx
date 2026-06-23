"use client";


import TradePreviewDialog from "./dialogs/TradePreviewDialog";

import { useSwap } from "@/hooks/useSwap";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

import AmountInput from "./AmountInput";
import QuoteDetails from "./QuoteDetails";
import {
  useSignAndSendTransaction,
} from "@privy-io/react-auth/solana";
import { useQuote } from "@/hooks/useQuote";
import {
    VersionedTransaction,
} from "@solana/web3.js";

import {
  usePrivy,
} from "@privy-io/react-auth";
import {
  useWallets,
} from "@privy-io/react-auth/solana";

const SOL =
  "So11111111111111111111111111111111111111112";

interface Props {
  tokenAddress: string;
}

export default function TradePanel({
  tokenAddress,
}: Props) {
  // 👇 ADDED LOG 1: Immediately after component starts
  
  const { user } = usePrivy();
  const { wallets } = useWallets();

  wallets.forEach((wallet) => {

        console.log("==============");

        console.dir(wallet);

        console.log(wallet);

        console.log(Object.getOwnPropertyNames(wallet));

        console.log(
            Object.getOwnPropertyNames(
                Object.getPrototypeOf(wallet)
            )
        );

  });
  

  

  

  

  

  
  
  user?.linkedAccounts.forEach((account, index) => {
    console.log(index, account);
    console.log(Object.keys(account));
  });

  const [side, setSide] =
    useState<"buy" | "sell">("buy");

  const [amount, setAmount] =
    useState("0.1");

  const lamports = useMemo(() => {
    const value = Number(amount);

    if (!value || value <= 0) {
        return 0;
    }

    return Math.floor(value * 1_000_000_000);
  }, [amount]);

  const inputMint =
    side === "buy" ? SOL : tokenAddress;

  const outputMint =
    side === "buy" ? tokenAddress : SOL;

  

  const { data, isLoading } =
    useQuote(
      inputMint,
      outputMint,
      lamports
    );
    

  const [previewOpen, setPreviewOpen] =
    useState(false);

  const swap =
    useSwap();
  const { signAndSendTransaction } =
    useSignAndSendTransaction();

  return (

    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Trade
      </h2>

      <div className="mb-6 flex gap-3">

        <Button
          variant={
            side === "buy"
              ? "default"
              : "outline"
          }
          onClick={() => setSide("buy")}
        >
          Buy
        </Button>

        <Button
          variant={
            side === "sell"
              ? "default"
              : "outline"
          }
          onClick={() => setSide("sell")}
        >
          Sell
        </Button>

      </div>

      <AmountInput
        amount={amount}
        setAmount={setAmount}
        balance={0}
        symbol={side === "buy" ? "SOL" : "TOKEN"}
      />

      <div className="my-6 flex justify-center text-2xl">
        ↓
      </div>

      <QuoteDetails
        quote={data}
      />

      <Button
        disabled={!data || isLoading}
        className="mt-6 w-full bg-violet-600"
        onClick={() => setPreviewOpen(true)}
      >
        {isLoading
          ? "Loading Quote..."
          : "Preview Trade"}
      </Button>
    <TradePreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        quote={data}
        loading={swap.isPending}
        onConfirm={async () => {

            const solWallet = wallets[0];

            if (!solWallet) {
                alert("No Solana wallet found.");
                return;
            }
            console.log(wallets[0]);
            console.log(Object.keys(wallets[0]));

            
            if (!solWallet) {

                alert("No Solana wallet found.");

                return;

            }
           

            try {

                const swapResponse =
                    await swap.mutateAsync({
                        quote: data,
                        publicKey: solWallet.address,
                    });

                const transaction =
                    VersionedTransaction.deserialize(
                        Buffer.from(
                            swapResponse.swapTransaction,
                            "base64"
                        )
                    );

                console.log(transaction);

                const wallet = wallets.find(
                    (w) => w.address === solWallet.address
                );
                 

                if (!wallet) throw new Error("Wallet not found");

                const result = await wallet.signAndSendTransaction({
                    transaction: transaction.serialize(),
                    chain: "solana:mainnet",
                });

                console.log(result);

            }
            catch(err){

                console.error(err);

            }

        }}
    />
    </div>

  );
}
