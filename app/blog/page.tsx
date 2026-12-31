import type { Metadata } from "next";
import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { Page } from "@/components/layout/Page";
import { PageHeader } from "@/components/ui/PageHeader";
import { posts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Notes",
  description: "Reflections on studying medicine, learning techniques and life in medical school.",
};

export default function BlogPage() {
  return (
    <Page>
      <PageHeader
        eyebrow="Notes"
        title={
          <>
            Notes from <em className="text-subtle">medical school.</em>
          </>
        }
        description="Reflections on studying medicine, learning techniques and life with the batch."
      />

      <ol className="space-y-4">
        {posts.map((p) => (
          <li key={p.slug} className="reveal">
            <GlassCard className="group grid gap-3 p-6 sm:p-8 lg:grid-cols-12 lg:gap-5">
              <span className="caption lg:col-span-3 lg:pt-2">{formatDate(p.date)}</span>
              <span className="lg:col-span-7">
                <Link
                  href={`/blog/${p.slug}`}
                  className="block font-serif text-h2 after:absolute after:inset-0 after:rounded-[1.25rem]"
                >
                  {p.title}
                </Link>
                <span className="mt-2 block max-w-xl text-muted">{p.excerpt}</span>
              </span>
              <span className="caption lg:col-span-2 lg:pt-2 lg:text-right">
                {p.tag} · {p.readTime}
              </span>
            </GlassCard>
          </li>
        ))}
      </ol>
    </Page>
  );
}
