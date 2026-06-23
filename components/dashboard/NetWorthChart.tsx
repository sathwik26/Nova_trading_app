"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { day: "Mon", value: 12000 },
  { day: "Tue", value: 14200 },
  { day: "Wed", value: 16800 },
  { day: "Thu", value: 15300 },
  { day: "Fri", value: 18800 },
  { day: "Sat", value: 21400 },
  { day: "Sun", value: 24500 },
];

export default function NetWorthChart() {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
      <h2 className="mb-6 text-xl font-semibold">Net Worth</h2>

      <div
        className="w-full"
        style={{
            height: 320,
            minWidth: 0,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="portfolio" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.05} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#27272A" vertical={false} />

            <XAxis dataKey="day" stroke="#71717A" />

            <YAxis stroke="#71717A" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="value"
              stroke="#8B5CF6"
              strokeWidth={3}
              fill="url(#portfolio)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}