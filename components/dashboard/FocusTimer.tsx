"use client";

import { useEffect, useState } from "react";
import { Tabs } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";

const modes = { Focus: 25 * 60, Short: 5 * 60, Long: 15 * 60 } as const;
type Mode = keyof typeof modes;
const modeNames = Object.keys(modes) as Mode[];
const TICKS = 60;

export function FocusTimer() {
  const [mode, setMode] = useState<Mode>("Focus");
  const [left, setLeft] = useState<number>(modes.Focus);
  const [running, setRunning] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (left > 0 || !running) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- stop once the countdown reaches zero
    setRunning(false);
    toast({ title: mode === "Focus" ? "Focus session complete" : "Break's over", description: "Nice work. Time to switch gears." });
  }, [left, running, mode, toast]);

  const switchMode = (m: Mode) => {
    setMode(m);
    setLeft(modes[m]);
    setRunning(false);
  };

  const total = modes[mode];
  const elapsed = Math.round((1 - left / total) * TICKS);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-baseline justify-between">
        <p className="caption text-fg">Focus timer</p>
        <span className="caption">
          {running && <span className="mr-1.5 inline-block size-1.5 animate-pulse rounded-full bg-signal align-middle" />}
          {running ? "In session" : "Ready"}
        </span>
      </div>
      <Tabs label="Timer mode" options={modeNames} value={mode} onChange={switchMode} className="mt-5" />

      <p className="mt-6 font-serif text-[clamp(4rem,9vw,6.5rem)] leading-none tabular-nums" role="timer" aria-live="off">
        {mm}
        <span className="text-subtle">:</span>
        {ss}
      </p>
      <div aria-hidden className="mt-5 flex h-4 items-end gap-[3px]">
        {Array.from({ length: TICKS }).map((_, i) => (
          <span
            key={i}
            className={`w-px flex-1 transition-colors ${i < elapsed ? "bg-fg" : "bg-[var(--stroke-strong)]"} ${i % 5 === 0 ? "h-full" : "h-2/3"} ${i === elapsed ? "bg-signal" : ""}`}
          />
        ))}
      </div>

      <div className="mt-auto flex items-center gap-6 pt-8 text-sm">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex h-10 items-center rounded-full bg-fg px-5 font-medium text-bg transition-colors hover:bg-[color-mix(in_oklab,var(--fg)_82%,var(--bg))]"
        >
          {running ? "Pause" : left < total ? "Resume" : "Start"}
        </button>
        <button type="button" onClick={() => switchMode(mode)} className="link">
          Reset
        </button>
      </div>
    </div>
  );
}
