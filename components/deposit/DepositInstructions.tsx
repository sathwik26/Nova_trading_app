export default function DepositInstructions() {
    return (
        <div className="rounded-2xl border border-white/10 bg-zinc-900 p-6">

            <h2 className="text-xl font-semibold mb-5">
                Deposit Instructions
            </h2>

            <ul className="space-y-3 text-zinc-400 list-disc pl-5">

                <li>
                    Send assets only to the selected blockchain.
                </li>

                <li>
                    Deposits usually arrive within a few minutes.
                </li>

                <li>
                    Sending assets on the wrong network may result in permanent loss.
                </li>

                <li>
                    Always verify the address before sending.
                </li>

            </ul>

        </div>
    );
}