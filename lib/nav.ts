import { Activity, BookOpen, Home, Mail, Route, Shapes, User, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon; primary?: boolean };

export const navItems: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: User, primary: true },
  { href: "/experience", label: "Journey", icon: Route, primary: true },
  { href: "/work", label: "Projects", icon: Shapes, primary: true },
  { href: "/blog", label: "Notes", icon: BookOpen, primary: true },
  { href: "/contact", label: "Contact", icon: Mail, primary: true },
  { href: "/dashboard", label: "Dashboard", icon: Activity },
];

/** Shown in the masthead; keys 1–5 jump to these. */
export const primaryNav = navItems.filter((n) => n.primary);

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
