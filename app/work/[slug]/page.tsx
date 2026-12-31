import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { GlassCard } from "@/components/glass/GlassCard";
import { Page } from "@/components/layout/Page";
import { Button } from "@/components/ui/Button";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import { ProjectArt } from "@/components/work/ProjectArt";
import { projects } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  const details = [
    ["Category", project.category],
    ["Year", project.year],
    ["Role", project.role],
    ["Keywords", project.tags.join(", ")],
  ];

  return (
    <Page>
      <article>
        <Link href="/work" className="link mt-8 inline-block text-sm text-muted">
          ← All projects
        </Link>

        <header className="grid gap-6 pt-10 pb-12 sm:pt-14 lg:grid-cols-12 lg:gap-5">
          <p className="caption lg:col-span-3 lg:pt-3">
            {project.category} · {project.year}
          </p>
          <div className="lg:col-span-9">
            <h1 className="font-serif text-h1">{project.title}</h1>
            <p className="mt-6 max-w-xl text-lead text-muted">{project.summary}</p>
            {project.link && (
              <Button href={project.link} className="mt-8">
                Learn more →
              </Button>
            )}
          </div>
        </header>

        <GlassCard className="p-2">
          <ViewTransition name={`plate-${project.slug}`} share="morph" default="none">
            <ProjectArt project={project} className="aspect-[16/9] overflow-hidden rounded-[0.875rem] sm:aspect-[16/8]" />
          </ViewTransition>
        </GlassCard>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-5">
          <aside className="lg:col-span-3">
            <GlassCard className="reveal p-2 lg:sticky lg:top-28">
              <dl>
                {details.map(([k, v]) => (
                  <div key={k} className="border-b border-stroke px-4 py-3 last:border-b-0">
                    <dt className="caption">{k}</dt>
                    <dd className="mt-1 text-sm">{v}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </aside>

          <div className="lg:col-span-7 lg:col-start-5">
            <dl className="reveal grid grid-cols-3 gap-3 sm:gap-4">
              {project.metrics.map((m) => (
                <GlassCard key={m.label} className="p-4 sm:p-5">
                  <dt className="caption">{m.label}</dt>
                  <dd className="mt-2 font-serif text-h2">{m.value}</dd>
                </GlassCard>
              ))}
            </dl>

            <div className="reveal mt-12 space-y-6 text-lead text-muted">
              <h2 className="caption text-fg">Overview</h2>
              {project.description.map((p, i) => (
                <p key={i} className={i === 0 ? "text-fg" : undefined}>
                  {p}
                </p>
              ))}
              <h2 className="caption pt-6 text-fg">What it taught me</h2>
              <p>
                Every experience in medical school teaches something beyond the textbook — patience, listening, teamwork
                and the quiet responsibility that comes with the white coat.
              </p>
            </div>
          </div>
        </div>

        <GlassCard className="group mt-24 p-7 sm:p-9">
          <p className="caption">Next project</p>
          <Link
            href={`/work/${next.slug}`}
            className="mt-3 block font-serif text-h2 after:absolute after:inset-0 after:rounded-[1.25rem]"
          >
            {next.title}{" "}
            <span className="inline-block text-subtle transition-transform duration-[var(--dur-2)] group-hover:translate-x-1">→</span>
          </Link>
        </GlassCard>
      </article>
    </Page>
  );
}
