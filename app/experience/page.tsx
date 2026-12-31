import type { Metadata } from "next";
import Link from "next/link";
import { Timeline } from "@/components/experience/Timeline";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journey",
  description: `The MBBS journey of ${profile.name} at ${profile.institution}.`,
};

export default function ExperiencePage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Journey"
        title={
          <>
            The road to <em className="text-subtle">becoming a doctor.</em>
          </>
        }
        description="From NEET to the wards — the milestones so far."
      />

      <Timeline />

      <section className="reveal mt-20 lg:grid lg:grid-cols-12 lg:gap-5">
        <p className="font-serif text-h3 lg:col-span-9 lg:col-start-4">
          Study partners, volunteers and mentors are always welcome.{" "}
          <Link href="/contact" className="link">
            Get in touch →
          </Link>
        </p>
      </section>
    </Page>
  );
}
