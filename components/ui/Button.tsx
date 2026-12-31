import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "link" | "signal";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-fg text-bg hover:bg-[color-mix(in_oklab,var(--fg)_82%,var(--bg))]",
  signal: "rounded-full bg-signal text-signal-fg hover:bg-[color-mix(in_oklab,var(--signal)_86%,var(--bg))]",
  outline: "rounded-full border border-stroke-strong text-fg hover:border-fg",
  link: "link px-0! h-auto! text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3.5 text-[13px] gap-1.5",
  md: "h-10 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

type BaseProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type ButtonProps = BaseProps &
  (
    | ({ href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">)
    | ({ href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)
  );

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-medium whitespace-nowrap transition-[background,color,border-color,text-decoration-color] duration-[var(--dur-2)] ease-[var(--ease)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50",
    sizes[size],
    variants[variant],
    className,
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    const external = /^(https?:|mailto:|#)/.test(href);
    return external ? (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        {...anchorProps}
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }
  const { type = "button", ...buttonProps } = rest as ComponentProps<"button">;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
