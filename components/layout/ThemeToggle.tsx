"use client";

import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { useMounted } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/** Switches theme with a circular reveal from the pointer, where view transitions are supported. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      setTheme(next);
      return;
    }
    const x = e.clientX || window.innerWidth - 40;
    const y = e.clientY || 28;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.dataset.themeSwitching = "";
    const t = document.startViewTransition(() => {
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      root.style.colorScheme = next;
      setTheme(next);
    });
    t.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.2, 0.7, 0.1, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
    t.finished.finally(() => delete root.dataset.themeSwitching);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn("group grid size-10 place-items-center rounded-full transition-colors hover:bg-fg/[0.06]", className)}
    >
      <span className="relative block size-3.5 overflow-hidden rounded-full border border-fg">
        <span
          className={cn(
            "absolute inset-y-0 left-1/2 w-1/2 bg-fg transition-transform duration-[var(--dur-3)] ease-[var(--ease)]",
            isDark && "-translate-x-full",
          )}
        />
      </span>
    </button>
  );
}
