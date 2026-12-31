"use client";

import { motion } from "framer-motion";

/** A monochrome monitor trace; the latest reading is marked in signal. */
export function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const w = 120;
  const h = 40;
  const max = Math.max(...data, 1);
  const min = Math.min(...data);
  const pts = data.map((v, i) => [
    (i / Math.max(data.length - 1, 1)) * w,
    h - 4 - ((v - min) / Math.max(max - min, 1)) * (h - 8),
  ]);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const ly = pts[pts.length - 1][1];

  return (
    <div className="relative">
    <svg viewBox={`0 0 ${w} ${h}`} className="chart-grid block h-12 w-full overflow-visible" preserveAspectRatio="none" aria-hidden>
      <motion.path
        key={line}
        d={line}
        fill="none"
        stroke="currentColor"
        strokeOpacity={up ? 0.9 : 0.5}
        strokeWidth="1.25"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: [0.2, 0.7, 0.1, 1] }}
      />
    </svg>
      <span
        aria-hidden
        className="absolute size-[5px] -translate-1/2 rounded-full bg-signal"
        style={{ left: "100%", top: `${(ly / h) * 100}%` }}
      />
    </div>
  );
}
