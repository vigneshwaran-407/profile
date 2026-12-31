import Link from "next/link";
import type { Metadata } from "next";
import { GlassCard } from "@/components/glass/GlassCard";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile, values } from "@/lib/content";
import { pad2 } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: `${profile.name} — ${profile.year} MBBS student at ${profile.institution}.`,
};

export default function AboutPage() {
  const facts = [
    ["Programme", `MBBS — ${profile.year} (${profile.yearShort})`],
    ["Institution", profile.institution],
    ["Batch", `${profile.batch.name}, ${profile.batch.year}`],
    ["Based in", profile.location],
    ["Languages", profile.languages],
  ];

  return (
    <Page>
      <PageHeader
        eyebrow="About"
        title={
          <>
            A student of medicine, <em className="text-subtle">and of people.</em>
          </>
        }
      />

      <section className="grid gap-12 lg:grid-cols-12 lg:gap-5">
        <div className="reveal space-y-6 text-lead text-muted lg:col-span-6 lg:col-start-4">
          {profile.bio.map((p, i) => (
            <p key={i} className={i === 0 ? "font-serif text-h3 text-fg" : undefined}>
              {p}
            </p>
          ))}
        </div>
        <GlassCard className="reveal self-start p-2 lg:col-span-3">
          <dl>
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-stroke px-4 py-3.5 last:border-b-0">
                <dt className="caption">{k}</dt>
                <dd className="mt-1 text-sm">{v}</dd>
              </div>
            ))}
          </dl>
        </GlassCard>
      </section>

      <section className="mt-28 sm:mt-36">
        <SectionHeading eyebrow="Principles" title="Three things I try to practise." />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} className="reveal">
              <GlassCard tilt className="h-full p-7">
                <span className="caption">{pad2(i + 1)}</span>
                <h3 className="mt-8 font-serif text-h3">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
              </GlassCard>
            </li>
          ))}
        </ol>
      </section>

      <section className="reveal mt-28 flex flex-wrap gap-x-10 gap-y-3 font-serif text-h3 sm:mt-36 lg:pl-[25%]">
        <Link href="/experience" className="link">
          The journey →
        </Link>
        <Link href="/contact" className="link">
          Write to me →
        </Link>
      </section>
    </Page>
  );
}
