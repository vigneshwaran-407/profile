"use client";

import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useUI } from "@/components/providers/UIProvider";
import { useToast } from "@/components/ui/Toast";
import { posts, profile, projects, socials } from "@/lib/content";
import { navItems } from "@/lib/nav";

function Item({
  children,
  onSelect,
  value,
  hint,
}: {
  children: ReactNode;
  onSelect: () => void;
  value: string;
  hint?: string;
}) {
  return (
    <Command.Item
      value={value}
      onSelect={onSelect}
      className="group mx-2 flex h-10 cursor-pointer items-center gap-3 rounded-xl px-3 text-sm text-muted transition-colors data-[selected=true]:bg-fg/[0.07] data-[selected=true]:text-fg"
    >
      {children}
      {hint && <span className="caption ml-auto">{hint}</span>}
    </Command.Item>
  );
}

const groupClass =
  "[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:tracking-[0.08em] [&_[cmdk-group-heading]]:text-subtle [&_[cmdk-group-heading]]:uppercase";


export function CommandPalette() {
  const { paletteOpen: open, setPaletteOpen: setOpen } = useUI();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const toast = useToast();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, setOpen]);

  const run = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[14vh]" onMouseDown={() => setOpen(false)}>
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[color-mix(in_oklab,var(--bg)_70%,transparent)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.1, 1] }}
            onMouseDown={(e) => e.stopPropagation()}
            className="glass-strong relative w-full max-w-xl overflow-hidden rounded-3xl"
          >
            <Command label="Search" loop>
              <div className="flex items-center justify-between border-b border-stroke px-4 pt-3">
                <span className="caption">Search</span>
                <span className="caption">
                  <span className="kbd">↑↓</span> <span className="kbd">↵</span> <span className="kbd">esc</span>
                </span>
              </div>
              <Command.Input
                autoFocus
                placeholder="Search pages, projects, notes…"
                className="h-14 w-full border-b border-stroke bg-transparent px-4 font-serif text-2xl outline-none placeholder:text-subtle"
              />
              <Command.List className="max-h-[min(60vh,440px)] overflow-y-auto overscroll-contain pb-2">
                <Command.Empty className="caption py-10 text-center">No results.</Command.Empty>

                <Command.Group heading="Pages" className={groupClass}>
                  {navItems.map((n) => (
                    <Item key={n.href} value={`go ${n.label}`} onSelect={() => run(() => router.push(n.href))}>
                      {n.label}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Projects" className={groupClass}>
                  {projects.map((p) => (
                    <Item
                      key={p.slug}
                      value={`project ${p.title} ${p.tags.join(" ")}`}
                      hint={p.category}
                      onSelect={() => run(() => router.push(`/work/${p.slug}`))}
                    >
                      {p.title}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Notes" className={groupClass}>
                  {posts.map((p) => (
                    <Item key={p.slug} value={`note ${p.title}`} hint={p.readTime} onSelect={() => run(() => router.push(`/blog/${p.slug}`))}>
                      {p.title}
                    </Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Actions" className={groupClass}>
                  <Item
                    value="toggle theme dark light mode"
                    onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                  >
                    Switch to {resolvedTheme === "dark" ? "light" : "dark"} theme
                  </Item>
                  <Item
                    value="copy email address"
                    hint={profile.email}
                    onSelect={() =>
                      run(() => {
                        navigator.clipboard?.writeText(profile.email);
                        toast({ title: "Email copied", description: profile.email });
                      })
                    }
                  >
                    Copy email
                  </Item>
                </Command.Group>

                <Command.Group heading="Elsewhere" className={groupClass}>
                  {socials.map((s) => (
                    <Item key={s.key} value={`social ${s.label}`} hint={s.handle} onSelect={() => run(() => window.open(s.href, "_blank", "noreferrer"))}>
                      {s.label}
                    </Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
