import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { GlassCard } from "@/components/glass/GlassCard";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile, socials } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Say hello to ${profile.name}.`,
};

const faqs = [
  {
    q: "Are you open to volunteering together?",
    a: "Always — health camps, awareness drives and first-aid sessions are some of my favourite things to do outside class.",
  },
  {
    q: "Can juniors reach out for guidance?",
    a: "Of course. Happy to share notes, resources and what I wish I'd known in first year.",
  },
  { q: "How quickly do you reply?", a: "Usually within a day or two — exams and postings permitting." },
];

export default function ContactPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s start <em className="text-subtle">a conversation.</em>
          </>
        }
        description="Batchmates, seniors, doctors or anyone curious about medicine — I'd love to hear from you."
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <GlassCard className="p-7 lg:sticky lg:top-28">
            <dl className="space-y-6">
              <div>
                <dt className="caption">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${profile.email}`} className="link text-sm break-all">
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="caption">Social</dt>
                <dd className="mt-2 space-y-1.5 text-sm">
                  {socials.map((s) => (
                    <a key={s.key} href={s.href} target="_blank" rel="noreferrer" className="link block w-fit">
                      {s.label} <span className="text-subtle">{s.handle}</span>
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="caption">Languages</dt>
                <dd className="mt-2 text-sm">{profile.languages}</dd>
              </div>
            </dl>
          </GlassCard>
        </aside>

        <GlassCard className="p-7 sm:p-10 lg:col-span-8">
          <ContactForm />
        </GlassCard>
      </div>

      <section className="mt-28 grid gap-6 sm:mt-36 lg:grid-cols-12 lg:gap-5">
        <p className="caption lg:col-span-3 lg:pt-3">Questions</p>
        <div className="space-y-3 lg:col-span-8 lg:col-start-5">
          {faqs.map((f) => (
            <GlassCard key={f.q}>
              <details className="group p-6">
                <summary className="flex cursor-pointer list-none items-baseline gap-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 font-serif text-h3">{f.q}</span>
                  <span aria-hidden className="text-subtle transition-transform duration-[var(--dur-2)] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-lg leading-relaxed text-muted">{f.a}</p>
              </details>
            </GlassCard>
          ))}
        </div>
      </section>
    </Page>
  );
}
