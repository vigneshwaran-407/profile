import Link from "next/link";
import { profile, socials } from "@/lib/content";
import { navItems } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-stroke">
      <div className="wrap flex flex-col gap-8 py-10 md:flex-row md:items-start md:justify-between">
        <p className="font-serif text-[1.375rem] leading-none">{profile.name}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted transition-colors hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-6 text-sm">
          {socials.map((s) => (
            <li key={s.key}>
              <a href={s.href} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-fg">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap border-t border-stroke py-5">
        <span className="caption">© 2026 {profile.name}</span>
      </div>
    </footer>
  );
}
