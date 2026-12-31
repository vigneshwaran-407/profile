"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HEATMAP_END, heatmap, levelOf } from "./data";

const levels = ["bg-[var(--stroke)]", "bg-fg/20", "bg-fg/40", "bg-fg/65", "bg-fg"];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dateFor(index: number) {
  const d = new Date(HEATMAP_END);
  d.setUTCDate(d.getUTCDate() - (heatmap.length - 1 - index));
  return d;
}

export function Heatmap() {
  const [active, setActive] = useState<number | null>(null);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);
  const total = heatmap.reduce((a, b) => a + b, 0);
  const weeks = Array.from({ length: heatmap.length / 7 }, (_, w) => heatmap.slice(w * 7, w * 7 + 7));

  const info =
    active === null
      ? `${total.toLocaleString("en-US")} study sessions in the last year`
      : `${heatmap[active]} study session${heatmap[active] === 1 ? "" : "s"} on ${dateFor(active).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}`;

  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="caption text-fg">Study sessions · 53 wk</p>
        <p className="caption" aria-live="polite">
          {info}
        </p>
      </div>
      <div ref={scroller} className="mt-5 overflow-x-auto pb-1">
        <div className="w-max">
          <div className="caption mb-2 flex gap-[3px] text-[10px]">
            {weeks.map((_, w) => {
              const d = dateFor(w * 7);
              const show = d.getUTCDate() <= 7;
              return (
                <span key={w} className="w-[11px] overflow-visible whitespace-nowrap">
                  {show ? months[d.getUTCMonth()] : ""}
                </span>
              );
            })}
          </div>
          <div className="flex gap-[3px]" onMouseLeave={() => setActive(null)}>
            {weeks.map((week, w) => (
              <div key={w} className="flex flex-col gap-[3px]">
                {week.map((count, d) => {
                  const idx = w * 7 + d;
                  return (
                    <span
                      key={d}
                      onMouseEnter={() => setActive(idx)}
                      className={cn(
                        "size-[11px] transition-colors",
                        levels[levelOf(count)],
                        active === idx && "bg-signal!",
                      )}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="caption mt-auto flex items-center justify-end gap-1.5 pt-4">
        Less
        {levels.map((l, i) => (
          <span key={i} className={cn("size-[11px]", l)} />
        ))}
        More
      </div>
    </div>
  );
}
