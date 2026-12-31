"use client";

import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { spring } from "@/lib/utils";

type Toast = { id: number; title: string; description?: string; tone: "success" | "info" };
type ToastInput = Omit<Toast, "id" | "tone"> & { tone?: Toast["tone"] };

const ToastContext = createContext<(t: ToastInput) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);

  const push = useCallback((t: ToastInput) => {
    const id = ++nextId.current;
    setToasts((prev) => [...prev.slice(-2), { tone: "success", ...t, id }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== id)), 3200);
  }, []);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex flex-col items-center gap-2 px-4 lg:bottom-8 lg:items-end lg:pr-8"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={spring}
                className="pointer-events-auto flex w-full max-w-sm items-start gap-3 border border-stroke-strong bg-elevated px-4 py-3"
              >
                <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${t.tone === "success" ? "bg-signal" : "bg-fg"}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{t.title}</p>
                  {t.description && <p className="caption mt-1 normal-case">{t.description}</p>}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
