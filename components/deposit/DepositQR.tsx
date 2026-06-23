"use client";

import QRCode from "react-qr-code";

export default function DepositQR({
    address,
}: {
    address: string;
}) {
    return (
        <div className="rounded-xl bg-white p-4">

            <QRCode
                value={address}
                size={180}
            />

        </div>
    );
}