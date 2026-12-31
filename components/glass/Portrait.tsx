import Image from "next/image";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

export function Portrait({ className, priority, sizes = "100vw" }: { className?: string; priority?: boolean; sizes?: string }) {
  return (
    <GlassCard tilt className={cn("group p-2", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[0.875rem] bg-surface">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes={sizes}
          {...(priority ? { preload: true } : { loading: "lazy" as const })}
          className="object-cover object-top transition-[scale] duration-[900ms] ease-[var(--ease)] group-hover:scale-[1.03]"
        />
      </div>
    </GlassCard>
  );
}
