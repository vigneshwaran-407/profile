"use client";

import { useState } from "react";
import { GlassCard } from "@/components/glass/GlassCard";
import { Tabs } from "@/components/ui/Tabs";
import { kpis, ranges, type Range } from "./data";
import { FocusTimer } from "./FocusTimer";
import { GoalRings } from "./GoalRings";
import { Heatmap } from "./Heatmap";
import { Sparkline } from "./Sparkline";

export function DashboardGrid() {
  const [range, setRange] = useState<Range>("30 days");

  return (
    <div className="space-y-4 lg:space-y-5">
      <div className="flex justify-end">
        <Tabs label="Time range" options={ranges} value={range} onChange={setRange} />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {kpis[range].map((k) => (
          <GlassCard key={k.label} className="p-6">
            <p className="caption">{k.label}</p>
            <p className="mt-3 font-serif text-h1 tabular-nums">{k.value}</p>
            <p className="caption mt-1 text-fg">{k.delta}</p>
            <div className="mt-5 text-fg">
              <Sparkline data={k.spark} up={k.up} />
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <Heatmap />
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
        <GlassCard>
          <FocusTimer />
        </GlassCard>
        <GlassCard>
          <GoalRings />
        </GlassCard>
      </div>
    </div>
  );
}
