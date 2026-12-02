"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost" | "quiet";

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
  magnetic?: boolean;
  size?: "md" | "sm";
}

const base =
  "group relative inline-flex select-none items-center justify-center gap-3 overflow-hidden rounded-full font-medium uppercase tracking-[0.14em] transition-[color,border-color,background-color] duration-500 ease-[var(--ease-out)] disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  md: "h-[3.25rem] px-6 text-[0.74rem]",
  sm: "h-10 px-4 text-[0.68rem]",
};

const variants: Record<Variant, string> = {
  primary: "bg-teal text-on-teal",
  ghost: "border border-white/15 text-fg hover:border-teal/70",
  quiet: "text-fg/80 hover:text-fg",
};

const fill: Record<Variant, string> = {
  primary: "bg-white",
  ghost: "bg-white/[0.06]",
  quiet: "bg-transparent",
};

function Inner({ children, icon, variant }: { children: ReactNode; icon?: ReactNode; variant: Variant }) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-[650ms] ease-[var(--ease-out)] group-hover:translate-y-0",
          fill[variant],
        )}
      />
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-[650ms] ease-[var(--ease-out)] group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-[650ms] ease-[var(--ease-out)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon && (
        <span className="relative transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-0.5 [&>svg]:size-4">
          {icon}
        </span>
      )}
    </>
  );
}

export function ButtonLink({
  children,
  variant = "primary",
  icon,
  className,
  magnetic = true,
  size = "md",
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const el = (
    <a data-cursor="button" className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </a>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

export function Button({
  children,
  variant = "primary",
  icon,
  className,
  magnetic = true,
  size = "md",
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const el = (
    <button type={type} data-cursor="button" className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <Inner icon={icon} variant={variant}>
        {children}
      </Inner>
    </button>
  );
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
