import Link from "next/link";
import { PulseLine } from "@/components/atlas/PulseLine";
import { GlassCard } from "@/components/glass/GlassCard";
import { Magnetic } from "@/components/glass/Magnetic";
import { Portrait } from "@/components/glass/Portrait";
import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { profile, projects, stats } from "@/lib/content";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <Page>
      <section className="@container pt-14 sm:pt-20">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted">
          <span className="size-1.5 rounded-full bg-signal" />
          {profile.year} MBBS · {profile.institution}
        </span>

        <h1 className="-ml-[0.04em] pt-8 font-serif text-display whitespace-nowrap sm:pt-10">{profile.name}</h1>
        <PulseLine beats={7} height={72} amplitude={0.44} strokeWidth={1.5} className="mt-4 h-14 sm:h-[72px]" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-5">
          <p className="font-serif text-h3 lg:col-span-7">
            Learning the science of medicine and the art of care — <em className="text-subtle">one patient at a time.</em>
          </p>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <Magnetic>
              <Button href="/experience" size="lg">
                Read the journey
              </Button>
            </Magnetic>
            <Magnetic>
              <Button href="/contact" size="lg" variant="outline">
                Get in touch
              </Button>
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="mt-28 grid gap-10 sm:mt-36 lg:grid-cols-12 lg:items-center lg:gap-5">
        <Portrait priority sizes="(min-width: 1024px) 34vw, 100vw" className="lg:col-span-5" />
        <div className="reveal lg:col-span-6 lg:col-start-7">
          <p className="caption">About</p>
          <p className="mt-4 font-serif text-h2">{profile.bio[0]}</p>
          <p className="mt-6 max-w-lg text-lead text-muted">{profile.bio[1]}</p>
          <Link href="/about" className="link mt-8 inline-block text-sm">
            More about me →
          </Link>
        </div>
      </section>

      <section className="mt-28 sm:mt-36">
        <SectionHeading eyebrow="At a glance" title="Beyond the classroom, so far.">
          <Link href="/dashboard" className="link text-sm">
            Open dashboard →
          </Link>
        </SectionHeading>
        <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {stats.map((s) => (
            <GlassCard key={s.label} className="reveal p-6">
              <dt className="caption">{s.label}</dt>
              <dd className="mt-4 font-serif text-h1 tabular-nums">
                {s.value}
                <span className="text-subtle">{s.suffix}</span>
              </dd>
            </GlassCard>
          ))}
        </dl>
      </section>

      <section className="mt-28 sm:mt-36">
        <SectionHeading eyebrow="Selected work" title="Work beyond the lecture hall.">
          <Link href="/work" className="link text-sm">
            All projects →
          </Link>
        </SectionHeading>
        <div className="mt-10">
          <ProjectGrid projects={featured} />
        </div>
      </section>

      <section className="mt-28 sm:mt-36">
        <GlassCard className="reveal flex flex-col items-start gap-8 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="caption">Contact</p>
            <h2 className="mt-4 max-w-2xl font-serif text-h2">
              Batchmates, seniors and fellow volunteers — <em className="text-subtle">always welcome.</em>
            </h2>
          </div>
          <Magnetic>
            <Button href="/contact" size="lg">
              Get in touch →
            </Button>
          </Magnetic>
        </GlassCard>
      </section>
    </Page>
  );
}
