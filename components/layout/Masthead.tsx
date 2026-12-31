"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useUI } from "@/components/providers/UIProvider";
import { profile } from "@/lib/content";
import { isActive, navItems, primaryNav } from "@/lib/nav";
import { cn, spring } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Masthead() {
  const pathname = usePathname();
  const { setPaletteOpen } = useUI();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const activeHref = primaryNav.find((n) => isActive(pathname, n.href))?.href ?? null;
  const pill = hovered ?? activeHref;

  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className="wrap relative">
        {/* The view-transition name sits on the glass itself: an ancestor with one would clip what the blur can see. */}
        <div
          className="glass flex h-14 items-center justify-between gap-4 rounded-full pr-2 pl-5"
          style={{ viewTransitionName: "site-header" }}
        >
          <Link href="/" className="font-serif text-[1.375rem] leading-none tracking-tight" aria-label={`${profile.name}, home`}>
            {profile.name}
          </Link>

          <nav aria-label="Main" className="hidden lg:block" onPointerLeave={() => setHovered(null)}>
            <ul className="flex items-center">
              {primaryNav.map((n) => {
                const active = n.href === activeHref;
                return (
                  <li key={n.href} className="relative">
                    {pill === n.href && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={spring}
                        className={cn(
                          "absolute inset-0 rounded-full",
                          active && !hovered ? "bg-fg/[0.08]" : "bg-fg/[0.06]",
                        )}
                      />
                    )}
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      onPointerEnter={() => setHovered(n.href)}
                      onFocus={() => setHovered(n.href)}
                      onBlur={() => setHovered(null)}
                      className={cn(
                        "relative block rounded-full px-4 py-2 text-sm transition-colors",
                        active ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search"
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg sm:flex"
            >
              <Search className="size-4" />
              <span className="kbd">⌘K</span>
            </button>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-index"
              className="h-10 rounded-full px-4 text-sm transition-colors hover:bg-fg/[0.06] lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-index"
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.2, 0.7, 0.1, 1] }}
              className="glass-strong absolute inset-x-5 top-full mt-2 origin-top overflow-hidden rounded-3xl bg-[var(--glass-fill-strong)] sm:inset-x-8 lg:hidden"
            >
              <ul className="p-2">
                {navItems.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.28, ease: [0.2, 0.7, 0.1, 1] }}
                  >
                    <Link
                      href={n.href}
                      className={cn(
                        "block rounded-2xl px-4 py-3 font-serif text-[2rem] leading-tight transition-colors hover:bg-fg/[0.06]",
                        isActive(pathname, n.href) ? "text-fg" : "text-muted",
                      )}
                    >
                      {n.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
