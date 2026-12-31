import { cn } from "@/lib/utils";

const bar = "animate-pulse bg-[var(--stroke)]";

export function DetailSkeleton({ narrow }: { narrow?: boolean }) {
  return (
    <div className={cn("wrap pt-16 sm:pt-24", narrow && "max-w-4xl")} aria-busy="true" aria-label="Loading">
      <div className={cn(bar, "h-3 w-32")} />
      <div className={cn(bar, "mt-10 h-16 w-3/4")} />
      <div className={cn(bar, "mt-4 h-5 w-1/2")} />
      <div className={cn(bar, "mt-12 aspect-[16/8]")} />
    </div>
  );
}
