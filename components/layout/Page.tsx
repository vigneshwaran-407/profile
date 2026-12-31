import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Route-level wrapper: crossfade-and-rise between pages via React view transitions. */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className={cn("wrap", className)}>{children}</div>
    </ViewTransition>
  );
}
