import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitText, type SplitPart } from "./SplitText";

interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
}

export function SectionLabel({ index, label, className }: SectionLabelProps) {
  return (
    <p data-reveal className={cn("eyebrow flex items-center gap-3 text-muted", className)}>
      <span className="text-teal">{index}</span>
      <span aria-hidden className="h-px w-8 bg-white/20" />
      <span>{label}</span>
    </p>
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string | SplitPart[];
  id?: string;
  breakBefore?: number[];
  aside?: ReactNode;
  className?: string;
}

export function SectionHeader({ index, label, title, id, breakBefore, aside, className }: SectionHeaderProps) {
  return (
    <header className={cn("grid gap-8 lg:grid-cols-12 lg:items-end", className)}>
      <div className="lg:col-span-3 lg:self-start lg:pt-4">
        <SectionLabel index={index} label={label} />
      </div>
      <div className="lg:col-span-9">
        <SplitText
          as="h2"
          id={id}
          text={title}
          breakBefore={breakBefore}
          className="font-display text-[clamp(2.5rem,6vw,6.25rem)] font-medium leading-[0.94] tracking-[-0.045em]"
          innerClassName="text-metal"
        />
        {aside && <div className="mt-8 max-w-2xl">{aside}</div>}
      </div>
    </header>
  );
}

/** Italic serif accent used inside headings. */
export const accent = "font-serif italic font-normal tracking-[-0.02em] text-teal-metal! pr-[0.06em]";
