"use client";

import { motion } from "framer-motion";
import { goals } from "@/lib/content";

/** 2026 goals as monitor bars: a hairline track, an ink fill and a signal tick at the reading. */
export function GoalRings() {
  const overall = Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length);
  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-baseline justify-between">
        <p className="caption text-fg">Goals · 2026</p>
        <span className="caption">{overall}% overall</span>
      </div>
      <ul className="mt-6 flex-1 space-y-5">
        {goals.map((g, i) => (
          <li key={g.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span>{g.label}</span>
              <span className="font-mono text-xs tabular-nums text-muted">{g.progress}%</span>
            </div>
            <div className="relative mt-2 h-px bg-[var(--stroke-strong)]">
              <motion.div
                className="absolute inset-y-0 left-0 origin-left bg-fg"
                style={{ width: `${g.progress}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.08, ease: [0.2, 0.7, 0.1, 1] }}
              />
              <span className="absolute -top-1 h-[9px] w-px bg-signal" style={{ left: `${g.progress}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
