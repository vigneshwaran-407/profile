import { seeded } from "@/components/dashboard/data";
import type { Project } from "@/lib/content";
import { cn, hashString } from "@/lib/utils";

const W = 400;
const H = 300;

/** Two decimals keep the inlined SVG markup compact. */
const r2 = (n: number) => Math.round(n * 100) / 100;

/** Population rings: concentric catchments with households scattered inside. */
function Community({ seed }: { seed: number }) {
  const rand = seeded(seed);
  const dots = Array.from({ length: 70 }, () => {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 120;
    return [r2(W / 2 + Math.cos(a) * r), r2(H / 2 + Math.sin(a) * r * 0.82)] as const;
  });
  return (
    <>
      {[40, 80, 120].map((r) => (
        <ellipse key={r} cx={W / 2} cy={H / 2} rx={r} ry={r * 0.82} strokeDasharray={r === 120 ? "2 4" : undefined} />
      ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.4} fill="currentColor" stroke="none" />
      ))}
      <circle cx={W / 2} cy={H / 2} r={5} className="text-signal" stroke="currentColor" />
    </>
  );
}

/** A loose cross-section: nested contours with hatching, like an anatomy plate. */
function Academic({ seed }: { seed: number }) {
  const rand = seeded(seed);
  const contour = (scale: number) => {
    const pts = Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r = (90 + rand() * 18) * scale;
      return `${(W / 2 + Math.cos(a) * r * 1.25).toFixed(1)},${(H / 2 + Math.sin(a) * r).toFixed(1)}`;
    });
    return `M${pts.join(" L")} Z`;
  };
  return (
    <>
      <path d={contour(1)} />
      <path d={contour(0.7)} />
      <path d={contour(0.36)} className="text-signal" stroke="currentColor" />
      {Array.from({ length: 16 }, (_, i) => (
        <line key={i} x1={110 + i * 12} y1={232} x2={128 + i * 12} y2={214} strokeOpacity={0.5} />
      ))}
    </>
  );
}

/** A scatter with a fitted line. */
function Research({ seed }: { seed: number }) {
  const rand = seeded(seed);
  const pts = Array.from({ length: 36 }, (_, i) => {
    const x = 60 + (i / 36) * 290;
    return [r2(x), r2(240 - (x - 60) * 0.55 - (rand() - 0.5) * 70)] as const;
  });
  return (
    <>
      <path d="M50 40 V250 H360" />
      {[100, 150, 200].map((y) => (
        <line key={y} x1={46} y1={y} x2={50} y2={y} />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.2} />
      ))}
      <line x1={60} y1={240} x2={350} y2={80} className="text-signal" stroke="currentColor" />
    </>
  );
}

/** A rosette of overlapping circles. */
function Creative({ seed }: { seed: number }) {
  const rand = seeded(seed);
  const n = 6 + Math.floor(rand() * 3);
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <circle key={i} cx={r2(W / 2 + Math.cos(a) * 48)} cy={r2(H / 2 + Math.sin(a) * 48)} r={62} />;
      })}
      <circle cx={W / 2} cy={H / 2} r={14} className="text-signal" stroke="currentColor" />
    </>
  );
}

const art = { Community, Academic, Research, Creative };

/** Generated monochrome line plate for a project, deterministic per slug. */
export function ProjectArt({ project, className }: { project: Project; className?: string }) {
  const Art = art[project.category];
  return (
    <div className={cn("relative bg-surface text-fg/70", className)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 size-full"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        aria-hidden
      >
        <Art seed={hashString(project.slug)} />
      </svg>
    </div>
  );
}
