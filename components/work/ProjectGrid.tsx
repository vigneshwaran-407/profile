"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState, ViewTransition } from "react";
import { GlassCard } from "@/components/glass/GlassCard";
import type { Project } from "@/lib/content";
import { cn, spring } from "@/lib/utils";
import { ProjectArt } from "./ProjectArt";

const categories = ["All", "Academic", "Community", "Research", "Creative"] as const;
type Filter = (typeof categories)[number];

export function ProjectGrid({ projects, filters = false }: { projects: Project[]; filters?: boolean }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects],
  );

  return (
    <div>
      {filters && (
        <div role="group" aria-label="Filter projects" className="glass mb-8 inline-flex max-w-full overflow-x-auto rounded-full p-1">
          {categories.map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={cn("relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors", active ? "text-bg" : "text-muted hover:text-fg")}
              >
                {active && <motion.span layoutId="project-filter" transition={spring} className="absolute inset-0 rounded-full bg-fg" />}
                <span className="relative">{c}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
            >
              <GlassCard tilt className="group h-full p-2">
                <ViewTransition name={`plate-${p.slug}`} share="morph" default="none">
                  <ProjectArt project={p} className="aspect-[4/3] overflow-hidden rounded-[0.875rem]" />
                </ViewTransition>
                <div className="px-3 pt-4 pb-3">
                  <p className="caption">
                    {p.category} · {p.year}
                  </p>
                  <h3 className="mt-2 font-serif text-h3">
                    <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[1.25rem]">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                  <span
                    aria-hidden
                    className="mt-4 inline-block text-sm text-subtle transition-[translate,color] duration-[var(--dur-2)] group-hover:translate-x-1 group-hover:text-fg"
                  >
                    View project →
                  </span>
                </div>
              </GlassCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
