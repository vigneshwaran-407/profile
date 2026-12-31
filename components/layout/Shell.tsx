import type { ReactNode } from "react";
import { Ambient } from "@/components/glass/Ambient";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { Masthead } from "./Masthead";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="caption fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-fg px-3 py-2 text-bg transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Ambient />
      <div className="flex min-h-dvh flex-col">
        <Masthead />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
      <CommandPalette />
    </>
  );
}
