"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { skillCategories } from "@/content/skills";
import { easeOutExpo, gsap } from "@/lib/gsap";
import { cn, isFinePointer, prefersReducedMotion } from "@/lib/utils";

/** Positions nodes on two concentric ellipses (percent coordinates inside the stage). */
function layout(count: number) {
  const outerCount = count > 9 ? Math.ceil(count * 0.6) : count;
  const innerCount = count - outerCount;
  const nodes: Array<{ x: number; y: number; depth: number }> = [];
  for (let i = 0; i < outerCount; i++) {
    const a = (i / outerCount) * Math.PI * 2 - Math.PI / 2 + 0.2;
    nodes.push({ x: 50 + Math.cos(a) * 41, y: 50 + Math.sin(a) * 40, depth: 60 });
  }
  for (let i = 0; i < innerCount; i++) {
    const a = (i / innerCount) * Math.PI * 2 - Math.PI / 2 + 0.55;
    nodes.push({ x: 50 + Math.cos(a) * 25, y: 50 + Math.sin(a) * 24, depth: 30 });
  }
  return nodes;
}

export function Expertise() {
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const category = skillCategories[active];
  const nodes = layout(category.items.length);

  // Subtle 3D tilt on the constellation.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !isFinePointer() || prefersReducedMotion()) return;
    const inner = stage.querySelector<HTMLElement>(".stage-3d");
    if (!inner) return;
    const rx = gsap.quickTo(inner, "rotationX", { duration: 1, ease: "power3.out" });
    const ry = gsap.quickTo(inner, "rotationY", { duration: 1, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 14);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = skillCategories.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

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
              Four disciplines I work across daily — the tools below come straight from production work in banking,
              telecom and SaaS. No percentage bars: the experience section shows what they were used for.
            </p>
          }
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-6">
          {/* Category tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            className="-mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] lg:mx-0 lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {skillCategories.map((c, i) => {
              const isActive = i === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => isFinePointer() && setActive(i)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  data-cursor="link"
                  className={cn(
                    "group relative flex shrink-0 items-center gap-4 rounded-full border px-5 py-3 text-left transition-colors duration-500 lg:rounded-none lg:border-0 lg:border-b lg:border-white/[0.08] lg:px-0 lg:py-7",
                    isActive ? "border-teal/60 text-fg" : "border-white/10 text-muted hover:text-fg",
                  )}
                >
                  <span className={cn("font-mono text-[0.68rem] transition-colors", isActive ? "text-teal" : "text-subtle")}>{c.index}</span>
                  <span className="whitespace-nowrap font-display text-base font-medium tracking-[-0.02em] lg:text-[clamp(1.5rem,2.4vw,2.25rem)] lg:tracking-[-0.035em]">
                    {c.title}
                  </span>
                  <span className="ml-auto hidden font-mono text-[0.68rem] text-subtle lg:block">
                    {String(c.items.length).padStart(2, "0")}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="expertise-indicator"
                      aria-hidden
                      className="absolute -bottom-px left-0 hidden h-px w-full bg-gradient-to-r from-teal to-transparent shadow-[0_0_12px_rgba(43,191,174,0.7)] lg:block"
                      transition={{ duration: 0.7, ease: easeOutExpo }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Constellation */}
          <div
            ref={stageRef}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            className="relative lg:col-span-8 lg:col-start-5"
          >
            <ul className="sr-only">
              {category.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>

            {/* Desktop / tablet stage */}
            <div aria-hidden className="relative hidden aspect-[16/11] [perspective:1400px] md:block">
              <div className="stage-3d absolute inset-0 [transform-style:preserve-3d]">
                <div className="absolute inset-0 rounded-[28px] border border-white/[0.06] bg-[radial-gradient(ellipse_at_center,rgba(43,191,174,0.07),transparent_65%)]" />
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
                  <ellipse cx="50" cy="50" rx="41" ry="40" fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="0.6 1.4" vectorEffect="non-scaling-stroke" />
                  <ellipse cx="50" cy="50" rx="25" ry="24" fill="none" stroke="rgba(255,255,255,0.06)" vectorEffect="non-scaling-stroke" />
                  <AnimatePresence>
                    <motion.g key={category.id}>
                      {nodes.map((n, i) => (
                        <motion.line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={n.x}
                          y2={n.y}
                          stroke="url(#line-grad)"
                          strokeWidth="1"
                          vectorEffect="non-scaling-stroke"
                          className="animate-dash"
                          strokeDasharray="3 5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9, delay: 0.05 + i * 0.03, ease: easeOutExpo }}
                        />
                      ))}
                    </motion.g>
                  </AnimatePresence>
                  <defs>
                    <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="rgba(43,191,174,0.7)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0.2)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Core */}
                <div className="absolute left-1/2 top-1/2 [transform:translate3d(-50%,-50%,80px)]">
                  <div className="relative grid size-40 place-items-center rounded-full border border-teal/40 bg-ink/80 text-center shadow-[0_0_80px_rgba(43,191,174,0.18)] lg:size-48">
                    <span className="animate-spin-slow absolute inset-[-10px] rounded-full border border-dashed border-white/10" />
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={category.id}
                        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                        transition={{ duration: 0.5, ease: easeOutExpo }}
                        className="px-5"
                      >
                        <p className="font-mono text-[0.62rem] tracking-[0.2em] text-teal">{category.index} / 04</p>
                        <p className="mt-2 font-display text-lg font-medium leading-tight tracking-[-0.02em] lg:text-xl">{category.title}</p>
                        <p className="mt-2 text-[0.68rem] leading-snug text-muted">{category.caption}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Nodes */}
                <AnimatePresence>
                  {category.items.map((item, i) => {
                    const n = nodes[i];
                    return (
                      <motion.div
                        key={`${category.id}-${item}`}
                        className="absolute"
                        style={{ left: `${n.x}%`, top: `${n.y}%`, x: "-50%", y: "-50%", z: n.depth }}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25 } }}
                        transition={{ duration: 0.7, delay: 0.1 + i * 0.035, ease: easeOutExpo }}
                      >
                        <span
                          className="relative inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-graphite-2/90 px-3.5 py-2 text-[0.78rem] font-medium tracking-[-0.01em] text-fg shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-[border-color,box-shadow,color] duration-300 hover:border-teal hover:text-teal-bright hover:shadow-[0_0_24px_rgba(43,191,174,0.35)] lg:text-[0.85rem]"
                          data-cursor="link"
                        >
                          <span className="size-1.5 rounded-full bg-teal shadow-[0_0_8px_rgba(43,191,174,0.9)]" />
                          {item}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile list */}
            <div aria-hidden className="md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-white/[0.07] bg-[radial-gradient(ellipse_at_top,rgba(43,191,174,0.08),transparent_70%)] p-5"
                >
                  <p className="font-mono text-[0.62rem] tracking-[0.2em] text-teal">{category.index} / 04</p>
                  <p className="mt-1 text-sm text-muted">{category.caption}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item, i) => (
                      <motion.span
                        key={item}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: i * 0.03, ease: easeOutExpo }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-graphite-2 px-3 py-1.5 text-[0.8rem]"
                      >
                        <span className="size-1 rounded-full bg-teal" />
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {category.extras && (
              <p className="mt-6 text-[0.82rem] leading-relaxed text-muted">
                <span className="eyebrow mr-3 text-subtle">Also</span>
                {category.extras.join(" · ")}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
