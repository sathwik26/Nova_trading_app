"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    TradingView: any;
  }
}

export default function TradingChart() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = document.getElementById("tradingview-widget");

    if (existing) existing.remove();

    const script = document.createElement("script");

    script.id = "tradingview-widget";

    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";

    script.async = true;

    script.innerHTML = JSON.stringify({
      autosize: true,
      width: "100%",
      height: "700",
      symbol: "BINANCE:SOLUSDT",
      interval: "15",
      timezone: "Etc/UTC",
      theme: "dark",
      style: "1",
      locale: "en",
      hide_top_toolbar: false,
      allow_symbol_change: true,
      save_image: false,
      calendar: false,
      support_host: "https://www.tradingview.com",
    });

    container.current?.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900 p-4">
      <div className="mb-4 text-xl font-semibold">
        Price Chart
      </div>

      <div
        ref={container}
        className="tradingview-widget-container h-[700px] w-full"
      />
    </div>
  );
}