import { skillCategories } from "@/content/skills";
import { cn } from "@/lib/utils";

/** Decorative tech ribbon between hero and expertise (full list is in the Expertise section). */
export function Marquee() {
  const rowA = [...skillCategories[0].items, ...skillCategories[1].items];
  const rowB = [...skillCategories[2].items, ...skillCategories[3].items];
  return (
    <div aria-hidden className="marquee relative overflow-hidden border-y border-white/[0.06] bg-graphite/60 py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <Row items={rowA} className="marquee-track" />
      <Row items={rowB} className="marquee-track-reverse mt-3" muted />
    </div>
  );
}

function Row({ items, className, muted }: { items: string[]; className?: string; muted?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("flex w-max items-center gap-8 will-change-transform", className)}>
      {doubled.map((item, i) => (
        <span key={i} className="flex items-center gap-8">
          <span
            className={cn(
              "font-display text-[clamp(1.5rem,3vw,2.6rem)] font-medium tracking-[-0.03em] whitespace-nowrap",
              muted ? "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]" : "text-fg/85",
            )}
          >
            {item}
          </span>
          <span className="size-1.5 rotate-45 bg-teal/70" />
        </span>
      ))}
    </div>
  );
}
