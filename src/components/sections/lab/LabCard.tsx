import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface LabCardProps {
  code: string;
  title: string;
  tech: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}

export function LabCard({ code, title, tech, hint, className, children }: LabCardProps) {
  return (
    <figure
      data-reveal
      className={cn(
        "group/lab relative overflow-hidden rounded-[14px] border border-white/[0.07] bg-graphite-2/70",
        className,
      )}
    >
      {children}
      <figcaption className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 md:p-6">
        <div>
          <p className="font-mono text-[0.62rem] tracking-[0.2em] text-teal">{code}</p>
          <p className="mt-1.5 font-display text-lg font-medium tracking-[-0.02em] text-fg">{title}</p>
        </div>
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-subtle">{tech}</p>
      </figcaption>
      {hint && (
        <p className="pointer-events-none absolute bottom-5 left-5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/45 md:bottom-6 md:left-6">
          {hint}
        </p>
      )}
    </figure>
  );
}
