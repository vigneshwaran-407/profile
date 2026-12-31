import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Sidenote } from "@/components/atlas/Sidenote";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { GlassCard } from "@/components/glass/GlassCard";
import { Page } from "@/components/layout/Page";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import { posts, profile } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton narrow />}>
      <PostDetail params={params} />
    </Suspense>
  );
}

async function PostDetail({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const next = posts[(index + 1) % posts.length];
  const notes = post.notes ?? [];

  return (
    <Page>
      <ReadingProgress />
      <article>
        <Link href="/blog" className="link mt-8 inline-block text-sm text-muted">
          ← All notes
        </Link>

        <header className="grid gap-6 pt-10 pb-12 sm:pt-14 lg:grid-cols-12 lg:gap-5">
          <div className="caption space-y-1 lg:col-span-3">
            <p>
              <span className="text-signal">{post.tag}</span>
            </p>
            <p>{formatDate(post.date)}</p>
            <p>{post.readTime} read</p>
          </div>
          <div className="lg:col-span-8">
            <h1 className="font-serif text-h1">{post.title}</h1>
            <p className="mt-6 max-w-xl text-lead text-muted">{post.excerpt}</p>
          </div>
        </header>

        <div className="grid border-t border-stroke pt-12 lg:grid-cols-12 lg:gap-5">
          <p className="caption mb-8 lg:col-span-3 lg:mb-0">By {profile.name}</p>
          <div className="space-y-6 text-lead text-muted lg:col-span-6">
            {post.body.map((para, i) => {
              const note = notes.findIndex((n) => n.p === i);
              return (
                <p key={i} className={`relative ${i === 0 ? "text-fg first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-serif first-letter:text-[4.2em] first-letter:leading-[0.8]" : ""}`}>
                  {para}
                  {note !== -1 && <Sidenote n={note + 1}>{notes[note].text}</Sidenote>}
                </p>
              );
            })}
            <blockquote className="my-14 border-y border-stroke py-10">
              <p className="font-serif text-h2 text-fg">
                “The good physician treats the disease; the great physician treats the patient who has the disease.”
              </p>
              <footer className="caption mt-5">— William Osler</footer>
            </blockquote>
            <p>
              Thanks for reading. If this resonated, I&apos;d love to hear from you —{" "}
              <a href={`mailto:${profile.email}`} className="link text-fg">
                write to me
              </a>
              .
            </p>
          </div>
        </div>

        <GlassCard className="group mt-24 p-7 sm:p-9">
          <p className="caption">Read next</p>
          <Link
            href={`/blog/${next.slug}`}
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
