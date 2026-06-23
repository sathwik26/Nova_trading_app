"use client";

interface Props {
    chain: "solana" | "ethereum";
    setChain: (chain: "solana" | "ethereum") => void;
}

export default function WalletSelector({
    chain,
    setChain,
}: Props) {
    return (
        <div className="flex gap-3">

            <button
                onClick={() => setChain("solana")}
                className={`rounded-xl px-5 py-2 transition

                ${
                    chain === "solana"
                        ? "bg-violet-600"
                        : "bg-zinc-800"
                }`}
            >
                Solana
            </button>

            <button
                onClick={() => setChain("ethereum")}
                className={`rounded-xl px-5 py-2 transition

                ${
                    chain === "ethereum"
                        ? "bg-violet-600"
                        : "bg-zinc-800"
                }`}
            >
                Ethereum
            </button>

        </div>
    );
}