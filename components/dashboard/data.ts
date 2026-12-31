/** Deterministic pseudo-random so prerendered output is stable across builds. */
export function seeded(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const ranges = ["7 days", "30 days", "12 months"] as const;
export type Range = (typeof ranges)[number];

function series(seed: number, n: number, base: number, amp: number) {
  const rand = seeded(seed);
  return Array.from({ length: n }, (_, i) => Math.max(0, base + Math.sin(i / 2.2) * amp * 0.5 + (rand() - 0.4) * amp));
}

export const kpis: Record<Range, { label: string; value: string; delta: string; up: boolean; spark: number[] }[]> = {
  "7 days": [
    { label: "Study hours", value: "34h", delta: "+3h", up: true, spark: series(1, 7, 5, 2) },
    { label: "Topics revised", value: "18", delta: "+4", up: true, spark: series(2, 7, 3, 2) },
    { label: "Flashcards", value: "640", delta: "+12%", up: true, spark: series(3, 7, 90, 40) },
    { label: "Screen time", value: "9h", delta: "−18%", up: false, spark: series(4, 7, 1.3, 0.8) },
  ],
  "30 days": [
    { label: "Study hours", value: "138h", delta: "+9h", up: true, spark: series(5, 30, 5, 2) },
    { label: "Topics revised", value: "72", delta: "+11", up: true, spark: series(6, 30, 3, 2) },
    { label: "Flashcards", value: "2.6k", delta: "+8%", up: true, spark: series(7, 30, 90, 40) },
    { label: "Screen time", value: "41h", delta: "−6%", up: false, spark: series(8, 30, 1.4, 0.8) },
  ],
  "12 months": [
    { label: "Study hours", value: "1.5k h", delta: "+14%", up: true, spark: series(9, 12, 125, 30) },
    { label: "Topics revised", value: "820", delta: "+120", up: true, spark: series(10, 12, 70, 20) },
    { label: "Flashcards", value: "31k", delta: "+24%", up: true, spark: series(11, 12, 2600, 700) },
    { label: "Screen time", value: "520h", delta: "−9%", up: false, spark: series(12, 12, 44, 10) },
  ],
};

/** 53 weeks × 7 days of study-session counts ending on a fixed date. */
export const HEATMAP_END = new Date(Date.UTC(2026, 11, 31));
export const heatmap = (() => {
  const rand = seeded(42);
  const days = 53 * 7;
  return Array.from({ length: days }, (_, i) => {
    const weekday = i % 7;
    const weekend = weekday === 0 || weekday === 6;
    const r = rand();
    const season = 0.6 + 0.4 * Math.sin(i / 40);
    const count = Math.round(Math.max(0, (r * 14 - (weekend ? 7 : 2)) * season));
    return count;
  });
})();

export function levelOf(count: number) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 9) return 3;
  return 4;
}
