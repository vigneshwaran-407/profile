"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Frosted surface lit by the cursor. `tilt` adds a gentle 3D lean toward the pointer.
 * For a clickable card, put a stretched link inside (`after:absolute after:inset-0`).
 */
export function GlassCard({
  children,
  className,
  tilt = false,
  strong = false,
}: {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  strong?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    px.set(x / r.width);
    py.set(y / r.height);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const lean = tilt && !reduced;

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={lean ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className={cn(strong ? "glass-strong" : "glass", "glass-lit rounded-[1.25rem]", className)}
    >
      {children}
    </motion.div>
  );
}
