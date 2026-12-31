import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  className,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("reveal grid gap-4 lg:grid-cols-12 lg:gap-5", className)}>
      <span className="caption lg:col-span-3 lg:pt-3">{eyebrow}</span>
      <div className="flex flex-wrap items-end justify-between gap-6 lg:col-span-9">
        <h2 className="max-w-2xl font-serif text-h2">{title}</h2>
        {children}
      </div>
    </div>
  );
}
