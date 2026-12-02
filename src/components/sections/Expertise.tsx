"use client";

import type { CSSProperties, PointerEvent } from "react";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { iconFor } from "@/content/skillIcons";
import { skillCategories } from "@/content/skills";
import { cn } from "@/lib/utils";

/** Accent pair per category for the travelling border light. */
const accents: Record<string, [string, string]> = {
  frontend: ["#61dafb", "#a78bfa"],
  backend: ["#6cc24a", "#5fe0d0"],
  data: ["#6b93f0", "#ff4f45"],
  cloud: ["#ff9900", "#2ea6f5"],
};

const layout: Record<string, string> = {
  frontend: "lg:col-span-5",
  backend: "lg:col-span-7",
  data: "lg:col-span-5",
  cloud: "lg:col-span-7",
};

function spotlight(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="02"
          label="Expertise"
          id="expertise-title"
          title={[{ text: "From interface" }, { text: "to infrastructure.", className: accent }]}
          breakBefore={[1]}
          aside={
            <p data-reveal className="text-[1.02rem] leading-relaxed text-muted">
              The toolkit behind a decade of production work in banking, telecom and SaaS — every technology here comes
              straight from my resume. No percentage bars: the experience section shows what they were used for.
            </p>
          }
        />

        <div className="mt-16 grid gap-5 md:mt-24 lg:grid-cols-12 lg:gap-6">
          {skillCategories.map((c, ci) => {
            const [a, b] = accents[c.id] ?? ["#2bbfae", "#a78bfa"];
            return (
              <article
                key={c.id}
                data-reveal
                aria-labelledby={`skills-${c.id}`}
                onPointerMove={spotlight}
                className={cn("glow-border glass group/card relative overflow-hidden rounded-[28px] p-6 md:p-8", layout[c.id])}
                style={{ "--gb": a, "--gb-2": b, "--gb-speed": `${7 + ci * 1.3}s` } as CSSProperties}
              >
                {/* pointer spotlight */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
                  style={{ background: `radial-gradient(420px circle at var(--mx,50%) var(--my,50%), ${a}1f, transparent 60%)` }}
                />
                <header className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow flex items-center gap-3" style={{ color: a }}>
                      <span className="grid size-7 place-items-center rounded-full border border-current/40 font-mono text-[0.62rem]">{c.index}</span>
                      {c.caption}
                    </p>
                    <h3
                      id={`skills-${c.id}`}
                      className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-none tracking-[-0.035em] text-metal"
                    >
                      {c.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[0.7rem] text-subtle">{String(c.items.length).padStart(2, "0")} tools</span>
                </header>

                <ul
                  className={cn(
                    "relative mt-8 grid gap-3",
                    c.id === "cloud" ? "grid-cols-3 sm:grid-cols-5" : "grid-cols-3 sm:grid-cols-4",
                  )}
                >
                  {c.items.map((item, i) => (
                    <SkillTile key={item} name={item} delay={-(i * 0.9 + ci * 1.7)} />
                  ))}
                </ul>

                {c.extras && (
                  <div className="relative mt-7 border-t border-white/[0.07] pt-5">
                    <p className="eyebrow text-subtle">Also in the toolbox</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.extras.map((x) => {
                        const { Icon, color } = iconFor(x);
                        return (
                          <li
                            key={x}
                            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.78rem] text-fg/85 transition-colors hover:border-white/25"
                          >
                            <Icon aria-hidden className="size-3.5" style={{ color }} />
                            {x}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SkillTile({ name, delay }: { name: string; delay: number }) {
  const { Icon, color } = iconFor(name);
  return (
    <li className="sway" style={{ "--sway-delay": `${delay}s`, "--sway-speed": `${7 + (Math.abs(delay) % 3)}s` } as CSSProperties}>
      <div
        data-cursor="link"
        className="group/tile relative flex h-full flex-col items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] px-2 pb-3 pt-4 text-center transition-[transform,border-color,box-shadow,background-color] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:bg-white/[0.05]"
        style={{ "--c": color } as CSSProperties}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${color}80, 0 12px 40px -8px ${color}55, inset 0 0 24px -6px ${color}40` }}
        />
        <span className="relative grid size-12 place-items-center">
          <span
            aria-hidden
            className="absolute inset-0 rounded-full opacity-35 blur-md transition-opacity duration-500 group-hover/tile:opacity-80"
            style={{ background: `radial-gradient(circle, ${color}, transparent 70%)` }}
          />
          <Icon
            aria-hidden
            className="relative size-7 transition-transform duration-500 ease-[var(--ease-out)] group-hover/tile:scale-115 group-hover/tile:-rotate-6"
            style={{ color, filter: `drop-shadow(0 0 10px ${color}66)` }}
          />
        </span>
        <span className="relative text-[0.74rem] font-medium leading-tight tracking-[-0.01em] text-fg/90">{name}</span>
      </div>
    </li>
  );
}
