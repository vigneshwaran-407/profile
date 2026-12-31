import { GlassCard } from "@/components/glass/GlassCard";
import { experience } from "@/lib/content";

export function Timeline() {
  return (
    <ol className="relative space-y-5 lg:space-y-8">
      {experience.map((e, i) => (
        <li key={e.role} className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <div className="lg:col-span-3 lg:pt-7">
            <p className="font-serif text-h3 tabular-nums lg:sticky lg:top-28">{e.period}</p>
          </div>
          <div className="relative lg:col-span-9">
            <GlassCard className="reveal p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className={`size-1.5 rounded-full ${i === 0 ? "bg-signal" : "bg-fg/30"}`} />
                <span className="caption">{i === 0 ? "Current" : "Completed"}</span>
              </div>
              <h3 className="mt-4 font-serif text-h2">{e.role}</h3>
              <p className="mt-4 max-w-2xl text-lead text-muted">{e.summary}</p>
              <ul className="mt-6 max-w-2xl">
                {e.achievements.map((a) => (
                  <li key={a} className="flex gap-3 border-t border-stroke py-3 text-[15px]">
                    <span aria-hidden className="text-subtle">
                      —
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </li>
      ))}
    </ol>
  );
}
