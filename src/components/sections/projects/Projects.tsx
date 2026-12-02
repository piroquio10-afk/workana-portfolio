"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { projects, type Project, type ProjectSpan } from "@/content/projects";
import { easeOutExpo } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";

const spanClass: Record<ProjectSpan, { col: string; aspect: string }> = {
  wide: { col: "md:col-span-7", aspect: "aspect-[16/11]" },
  narrow: { col: "md:col-span-5", aspect: "aspect-[4/5]" },
  full: { col: "md:col-span-10 md:col-start-2", aspect: "aspect-[16/9] md:aspect-[21/9]" },
};

/** Vertical rhythm offsets so the grid reads as an editorial spread, not a card wall. */
const offsets = ["", "md:mt-40", "md:-mt-10", "md:mt-28", "md:mt-12", "md:mt-24"];

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const { scrollTo } = useApp();

  const closeProject = useCallback(() => {
    setSelected(null);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  const openProject = (p: Project, e: MouseEvent<HTMLElement>) => {
    triggerRef.current = e.currentTarget;
    setSelected(p);
  };

  return (
    <section id="case-studies" aria-labelledby="case-studies-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Case studies"
          id="case-studies-title"
          title={[{ text: "Engineering work," }, { text: "measured in outcomes.", className: accent }]}
          breakBefore={[1]}
          aside={
            <p data-reveal className="text-[1.02rem] leading-relaxed text-muted">
              Case studies from my professional and academic work. The visuals are illustrative; every figure is a real
              result.
            </p>
          }
        />

        <LayoutGroup>
          <div className="mt-20 grid grid-cols-1 gap-x-6 gap-y-20 md:mt-28 md:grid-cols-12 md:gap-y-12">
            {projects.map((p, i) => {
              const s = spanClass[p.span];
              const isSelected = selected?.slug === p.slug;
              return (
                <article key={p.slug} data-reveal className={cn(s.col, offsets[i % offsets.length])}>
                  <button
                    type="button"
                    onClick={(e) => openProject(p, e)}
                    data-cursor="view"
                    data-cursor-label="View project"
                    aria-label={`Open case study: ${p.title}`}
                    className="group block w-full text-left"
                  >
                    <div className={cn("relative overflow-hidden rounded-[6px]", s.aspect)}>
                      {isSelected ? (
                        <div className="absolute inset-0 bg-graphite" />
                      ) : (
                        <motion.div
                          layoutId={`visual-${p.slug}`}
                          className="absolute inset-0 overflow-hidden rounded-[6px] [clip-path:inset(3%_3%_3%_3%_round_6px)] transition-[clip-path] duration-[900ms] ease-[var(--ease-out)] group-hover:[clip-path:inset(0%_0%_0%_0%_round_6px)] group-focus-visible:[clip-path:inset(0%_0%_0%_0%_round_6px)]"
                          transition={{ duration: 0.9, ease: easeOutExpo }}
                        >
                          <ProjectVisual project={p} index={i} className="size-full" />
                        </motion.div>
                      )}
                    </div>
                  </button>

                  <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto]">
                    <div>
                      <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                        <span className="text-teal">{p.category}</span>
                        <span aria-hidden className="h-px w-4 bg-white/20" />
                        <span>{p.period}</span>
                      </p>
                      <h3 className="mt-3 font-display text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                        <button
                          type="button"
                          onClick={(e) => openProject(p, e)}
                          data-cursor="link"
                          className="text-left transition-colors hover:text-teal-bright"
                        >
                          {p.title}
                        </button>
                      </h3>
                      {p.context && <p className="mt-1.5 text-sm text-subtle">{p.context}</p>}
                      <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
                    </div>
                  </div>
                  {p.stack && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {p.stack.map((t) => (
                        <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.66rem] text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>

          <div data-reveal className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-10 md:mt-32 md:flex-row md:items-center">
            <p className="max-w-xl font-display text-[clamp(1.3rem,2.2vw,1.9rem)] leading-tight tracking-[-0.02em] text-fg/90">
              Want the details behind these numbers?{" "}
              <span className="font-serif italic text-teal-bright">I’m happy to walk you through them.</span>
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#contact");
              }}
              data-cursor="link"
              className="group inline-flex items-center gap-3 text-[0.78rem] font-medium uppercase tracking-[0.14em]"
            >
              <span className="relative">
                Start a conversation
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 bg-teal transition-transform duration-500 group-hover:origin-left group-hover:scale-x-0" />
              </span>
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>

          <ProjectModal
            project={selected}
            index={selected ? projects.findIndex((p) => p.slug === selected.slug) : 0}
            onClose={closeProject}
          />
        </LayoutGroup>
      </div>
    </section>
  );
}

function ProjectModal({ project, index, onClose }: { project: Project | null; index: number; onClose: () => void }) {
  const { lockScroll, unlockScroll } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    lockScroll();
    const t = window.setTimeout(() => closeRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [project, lockScroll, unlockScroll, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-ink/85 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, delay: 0.1 } }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <div className="flex min-h-full items-start justify-center px-3 py-6 md:px-8 md:py-14">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <motion.div
                layoutId={`visual-${project.slug}`}
                className="relative aspect-[16/10] overflow-hidden rounded-[10px] md:aspect-[16/8]"
                transition={{ duration: 0.9, ease: easeOutExpo }}
              >
                <ProjectVisual project={project} index={index} large className="size-full" />
              </motion.div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                data-cursor="button"
                className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/20 bg-ink/70 backdrop-blur transition-colors hover:border-teal hover:bg-teal hover:text-on-teal md:right-5 md:top-5"
              >
                <X className="size-4" aria-hidden />
              </button>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }}
                transition={{ duration: 0.8, delay: 0.25, ease: easeOutExpo }}
                className="mt-3 rounded-[10px] border border-white/[0.08] bg-graphite p-6 md:p-12"
              >
                <p className="eyebrow flex flex-wrap items-center gap-3 text-muted">
                  <span className="text-teal">{project.category}</span>
                  <span aria-hidden className="h-px w-4 bg-white/20" />
                  {project.period}
                </p>
                <h3 id="project-modal-title" className="mt-4 font-display text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1] tracking-[-0.045em] text-metal">
                  {project.title}
                </h3>
                {project.context && <p className="mt-3 text-teal-bright/90">{project.context}</p>}

                <div className="mt-10 grid gap-10 md:grid-cols-12">
                  <div className="space-y-5 md:col-span-7">
                    {(project.description ?? [project.summary]).map((para) => (
                      <p key={para} className="text-[1.05rem] leading-relaxed text-fg/85">
                        {para}
                      </p>
                    ))}
                    {project.highlights && (
                      <ul className="space-y-3 border-l border-white/10 pl-5 pt-2">
                        {project.highlights.map((h) => (
                          <li key={h} className="text-[0.98rem] leading-relaxed text-muted">
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <dl className="space-y-8 md:col-span-4 md:col-start-9">
                    {project.metric && (
                      <div>
                        <dt className="eyebrow text-subtle">Result</dt>
                        <dd className="mt-2">
                          <span className="block font-display text-5xl font-semibold tracking-[-0.05em] text-teal-metal">{project.metric.value}</span>
                          <span className="mt-1 block text-sm text-muted">{project.metric.label}</span>
                        </dd>
                      </div>
                    )}
                    {project.stack && (
                      <div>
                        <dt className="eyebrow text-subtle">Stack</dt>
                        <dd className="mt-3 flex flex-wrap gap-2">
                          {project.stack.map((t) => (
                            <span key={t} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.7rem] text-fg/80">
                              {t}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {(project.links?.live || project.links?.github) && (
                      <div>
                        <dt className="eyebrow text-subtle">Links</dt>
                        <dd className="mt-3 flex flex-col gap-2">
                          {project.links.live && (
                            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-teal-bright hover:underline">
                              Live website <ArrowUpRight className="size-4" aria-hidden />
                            </a>
                          )}
                          {project.links.github && (
                            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-teal-bright hover:underline">
                              Source on GitHub <ArrowUpRight className="size-4" aria-hidden />
                            </a>
                          )}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
