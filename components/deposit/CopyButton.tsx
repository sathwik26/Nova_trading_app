"use client";

import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function CopyButton({
    value,
}: {
    value: string;
}) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        await navigator.clipboard.writeText(value);

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 2000);
    }

    return (
        <Button
            size="sm"
            variant="secondary"
            onClick={copy}
        >
            {copied ? (
                <Check size={16} />
            ) : (
                <Copy size={16} />
            )}
        </Button>
    );
}