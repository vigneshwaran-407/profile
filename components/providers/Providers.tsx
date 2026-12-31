"use client";

import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/Toast";
import { UIProvider } from "./UIProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <UIProvider>
          <ToastProvider>{children}</ToastProvider>
        </UIProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}
