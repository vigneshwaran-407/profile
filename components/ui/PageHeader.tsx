import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Page opener: eyebrow in the margin, serif title on the grid. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("grid gap-6 pt-16 pb-12 sm:pt-24 lg:grid-cols-12 lg:gap-5", className)}>
      <p className="caption lg:col-span-3 lg:pt-3">{eyebrow}</p>
      <div className="lg:col-span-9">
        <h1 className="font-serif text-h1">{title}</h1>
        {description && <p className="mt-6 max-w-xl text-lead text-muted">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
