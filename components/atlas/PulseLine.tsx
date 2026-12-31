"use client";

import { useAnimationFrame, useInView, useReducedMotion, useScroll, useVelocity } from "framer-motion";
import { useMemo, useRef } from "react";
import { cn } from "@/lib/utils";

const BEAT = 120;
const BPM = 72;

/** One PQRST complex starting at x0, drawn around the baseline `mid`. */
function beat(x0: number, mid: number, amp: number) {
  const y = (k: number) => (mid - amp * k).toFixed(2);
  return [
    `L${x0 + 18} ${mid}`,
    `Q${x0 + 24} ${y(0.14)} ${x0 + 30} ${mid}`,
    `L${x0 + 40} ${mid}`,
    `L${x0 + 43} ${y(-0.12)}`,
    `L${x0 + 47} ${y(1)}`,
    `L${x0 + 51} ${y(-0.32)}`,
    `L${x0 + 55} ${mid}`,
    `L${x0 + 64} ${mid}`,
    `Q${x0 + 74} ${y(0.26)} ${x0 + 84} ${mid}`,
    `L${x0 + BEAT} ${mid}`,
  ].join(" ");
}

/**
 * A live ECG trace at 72 bpm. It quickens with scroll velocity, pauses off-screen
 * and holds still for reduced motion. `flat` draws an asystole line.
 */
export function PulseLine({
  beats = 6,
  height = 40,
  amplitude = 0.42,
  flat = false,
  strokeWidth = 1.25,
  className,
}: {
  beats?: number;
  height?: number;
  amplitude?: number;
  flat?: boolean;
  strokeWidth?: number;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<SVGGElement>(null);
  const inView = useInView(wrap);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const state = useRef({ offset: 0, speed: 1 });

  const width = beats * BEAT;
  const d = useMemo(() => {
    const mid = height / 2;
    if (flat) return `M0 ${mid} L${width * 2} ${mid}`;
    let path = `M0 ${mid}`;
    for (let i = 0; i < beats * 2; i++) path += ` ${beat(i * BEAT, mid, height * amplitude)}`;
    return path;
  }, [beats, height, amplitude, flat, width]);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced || flat || !track.current) return;
    const s = state.current;
    const target = 1 + Math.min(Math.abs(velocity.get()) / 1200, 1.6);
    s.speed += (target - s.speed) * 0.06;
    s.offset = (s.offset + ((BEAT * BPM) / 60000) * delta * s.speed) % width;
    track.current.setAttribute("transform", `translate(${-s.offset} 0)`);
  });

  return (
    <div
      ref={wrap}
      aria-hidden
      className={cn("overflow-hidden text-signal [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]", className)}
    >
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="block h-full w-full">
        <g ref={track}>
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  );
}
