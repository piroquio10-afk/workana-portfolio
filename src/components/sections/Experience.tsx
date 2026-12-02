"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { experience } from "@/content/experience";
import { easeOutExpo, gsap, ScrollTrigger } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

export function Experience() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Record<string, boolean>>({ [experience[0].id]: true });
  const listRef = useRef<HTMLOListElement>(null);
  const current = experience[active];

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // Progress line drawn by scroll.
      if (!reduce) {
        gsap.fromTo(
          ".timeline-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
          },
        );
      }
      // Active entry follows the reading position.
      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    }, list);
    return () => ctx.revert();
  }, []);

  // Expanding entries changes page height.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 650);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-white/[0.06] bg-graphite/45 py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_10%_0%,rgba(43,191,174,0.07),transparent)]" />
      <div className="container-x relative">
        <SectionHeader
          index="03"
          label="Experience"
          id="experience-title"
          title={[{ text: "A career built across" }, { text: "banking, telecom & SaaS.", className: accent }]}
          breakBefore={[1]}
        />

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-6">
          {/* Sticky period display */}
          <aside aria-hidden className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-32">
              <p className="eyebrow text-subtle">
                <span className="text-teal">{String(active + 1).padStart(2, "0")}</span> / {String(experience.length).padStart(2, "0")}
              </p>
              <div className="relative mt-6 h-[clamp(6rem,10vw,9.5rem)] overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={current.id}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.9, ease: easeOutExpo }}
                    className="font-display text-[clamp(5rem,9vw,8.75rem)] font-semibold leading-none tracking-[-0.06em] text-metal"
                  >
                    {current.years.from}
                  </motion.p>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: easeOutExpo }}
                >
                  <p className="mt-4 font-serif text-3xl italic text-teal-bright">→ {current.years.to}</p>
                  <p className="mt-6 max-w-xs text-sm text-muted">{current.company}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-10 flex gap-1.5">
                {experience.map((e, i) => (
                  <span
                    key={e.id}
                    className={cn("h-1 rounded-full transition-all duration-700", i === active ? "w-10 bg-teal" : "w-3 bg-white/15")}
                  />
                ))}
              </div>
            </div>
          </aside>

          {/* Timeline */}
          <ol ref={listRef} className="relative lg:col-span-8">
            <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-white/10 md:left-[11px]" />
            <span
              aria-hidden
              className="timeline-progress absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-teal via-teal to-teal/20 shadow-[0_0_12px_rgba(43,191,174,0.6)] md:left-[11px]"
            />
            {experience.map((job, i) => {
              const isOpen = !!open[job.id];
              const isActive = i === active;
              return (
                <li key={job.id} className="timeline-item relative pb-14 pl-10 last:pb-0 md:pb-20 md:pl-16">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border transition-all duration-500 md:size-[23px]",
                      isActive ? "border-teal bg-teal/15 shadow-[0_0_20px_rgba(43,191,174,0.6)]" : "border-white/20 bg-graphite",
                    )}
                  >
                    <span className={cn("size-[5px] rounded-full transition-colors duration-500 md:size-[7px]", isActive ? "bg-teal" : "bg-white/30")} />
                  </span>

                  <div data-reveal>
                  <article
                    className={cn(
                      "glass relative rounded-[24px] border p-6 transition-[opacity,border-color,box-shadow] duration-700 md:p-9",
                      isActive
                        ? "glow-border border-transparent opacity-100 shadow-[0_30px_80px_-40px_rgba(43,191,174,0.45)]"
                        : "border-white/[0.07] lg:opacity-60",
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <p className="eyebrow text-muted">{job.period}</p>
                      {job.engagement && (
                        <span className="eyebrow rounded-full border border-white/15 px-2.5 py-1 text-[0.6rem] text-fg/80">{job.engagement}</span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-[clamp(1.7rem,3.2vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                      {job.company}
                    </h3>
                    <p className="mt-2 text-[1rem] text-teal-bright/90">{job.role}</p>

                    <div className="mt-7 grid gap-6 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-10">
                      <p
                        className={cn(
                          "font-display text-[clamp(2.6rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.05em]",
                          isActive ? "text-aurora" : "text-metal",
                        )}
                      >
                        {job.highlight.value}
                      </p>
                      <p className="max-w-xs pb-1.5 text-sm leading-snug text-muted">{job.highlight.label}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen((o) => ({ ...o, [job.id]: !o[job.id] }))}
                      aria-expanded={isOpen}
                      aria-controls={`ach-${job.id}`}
                      data-cursor="link"
                      className="group mt-8 inline-flex items-center gap-3 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-fg/85 transition-colors hover:text-fg"
                    >
                      <span className={cn("grid size-8 place-items-center rounded-full border transition-all duration-500", isOpen ? "rotate-45 border-teal bg-teal text-on-teal" : "border-white/20 group-hover:border-teal")}>
                        <Plus className="size-3.5" aria-hidden />
                      </span>
                      {isOpen ? "Hide achievements" : `Achievements (${job.achievements.length})`}
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`ach-${job.id}`}
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease: easeOutExpo }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-6 space-y-3.5 border-l border-white/10 pl-5">
                            {job.achievements.map((a, ai) => (
                              <motion.li
                                key={a}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.08 + ai * 0.06, ease: easeOutExpo }}
                                className="relative max-w-2xl text-[0.98rem] leading-relaxed text-fg/85 before:absolute before:-left-[23px] before:top-[0.7em] before:size-[5px] before:rounded-full before:bg-teal"
                              >
                                {a}
                              </motion.li>
                            ))}
                          </ul>
                          {job.stack && (
                            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                              {job.stack.map((s) => (
                                <li key={s} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.68rem] text-muted">
                                  {s}
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
