"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

/**
 * Soft light behind the glass. Two pools drift on their own; the third trails the cursor,
 * so frosted surfaces visibly pick up colour as the pointer moves across the page.
 */
export function Ambient() {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 40, damping: 18, mass: 1 });
  const y = useSpring(my, { stiffness: 40, damping: 18, mass: 1 });

  useEffect(() => {
    mx.set(window.innerWidth * 0.7);
    my.set(window.innerHeight * 0.35);
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduced]);

  const drift = (dx: number, dy: number, duration: number) =>
    reduced ? {} : { animate: { x: [0, dx, 0], y: [0, dy, 0] }, transition: { duration, repeat: Infinity, ease: "easeInOut" as const } };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        {...drift(80, 60, 26)}
        className="absolute -top-[20vmax] -left-[15vmax] size-[60vmax] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, var(--ambient-a), transparent 65%)" }}
      />
      <motion.div
        {...drift(-70, -50, 32)}
        className="absolute -right-[18vmax] -bottom-[25vmax] size-[65vmax] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, var(--ambient-b), transparent 65%)" }}
      />
      <motion.div
        style={{ x, y, background: "radial-gradient(circle, var(--ambient-c), transparent 65%)" }}
        className="absolute top-0 left-0 -mt-[22vmax] -ml-[22vmax] size-[44vmax] rounded-full blur-[70px]"
      />
    </div>
  );
}
