"use client";

import { motion } from "framer-motion";
import { useId, type KeyboardEvent } from "react";
import { cn, spring } from "@/lib/utils";

/** Mono text toggles with a sliding signal underline. */
export function Tabs<T extends string>({
  options,
  value,
  onChange,
  className,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
  label: string;
}) {
  const id = useId();

  const onKey = (e: KeyboardEvent) => {
    const i = options.indexOf(value);
    if (e.key === "ArrowRight") onChange(options[(i + 1) % options.length]);
    if (e.key === "ArrowLeft") onChange(options[(i - 1 + options.length) % options.length]);
  };

  return (
    <div role="tablist" aria-label={label} onKeyDown={onKey} className={cn("inline-flex gap-5", className)}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            role="tab"
            type="button"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(opt)}
            className={cn("caption relative pb-1.5 transition-colors", active ? "text-fg" : "hover:text-fg")}
          >
            {opt}
            {active && <motion.span layoutId={`tab-${id}`} transition={spring} className="absolute inset-x-0 bottom-0 h-px bg-signal" />}
          </button>
        );
      })}
    </div>
  );
}
