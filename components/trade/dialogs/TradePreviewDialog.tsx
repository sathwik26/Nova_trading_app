"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;

    quote: any;

    onConfirm: () => void;

    loading: boolean;
}

export default function TradePreviewDialog({
    open,
    onOpenChange,
    quote,
    onConfirm,
    loading,
}: Props) {

    if (!quote) return null;

    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <DialogContent className="bg-zinc-900 border-white/10">

                <DialogHeader>

                    <DialogTitle>

                        Review Trade

                    </DialogTitle>

                </DialogHeader>

                <div className="space-y-5 mt-5">

                    <div className="flex justify-between">

                        <span>Expected Output</span>

                        <span>

                            {Number(
                                quote.outAmount
                            ).toLocaleString()}

                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span>Price Impact</span>

                        <span>

                            {(Number(
                                quote.priceImpactPct
                            ) * 100).toFixed(3)}
                            %

                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span>Route</span>

                        <span>

                            {quote.routePlan.length}

                        </span>

                    </div>

                    <div className="flex justify-between">

                        <span>Minimum Received</span>

                        <span>

                            {Number(
                                quote.otherAmountThreshold
                            ).toLocaleString()}

                        </span>

                    </div>

                </div>

                <Button
                    className="mt-8 w-full"
                    disabled={loading}
                    onClick={onConfirm}
                >

                    {loading
                        ? "Preparing Transaction..."
                        : "Confirm Trade"}

                </Button>

            </DialogContent>

        </Dialog>
    );
}