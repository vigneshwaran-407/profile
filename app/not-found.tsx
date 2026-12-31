import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70vh] flex-col justify-center py-24">
      <p className="caption">Error 404</p>
      <h1 className="mt-6 max-w-3xl font-serif text-h1">
        Page not found. <em className="text-subtle">It may have moved.</em>
      </h1>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 font-serif text-h3">
        <Link href="/" className="link">
          Back to home →
        </Link>
        <Link href="/work" className="link">
          Browse projects →
        </Link>
      </div>
    </div>
  );
}
