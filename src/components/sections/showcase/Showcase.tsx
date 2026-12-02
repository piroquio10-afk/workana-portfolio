"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { TbDeviceMobile, TbLayoutDashboard, TbMail, TbWorldWww } from "react-icons/tb";
import { useApp } from "@/components/providers/AppProviders";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { showcase, type ShowcaseItem } from "@/content/showcase";
import { easeOutExpo } from "@/lib/gsap";
import { cn, isFinePointer, prefersReducedMotion } from "@/lib/utils";

const frameIcon = { browser: TbWorldWww, app: TbDeviceMobile, email: TbMail, dashboard: TbLayoutDashboard };

export function Showcase() {
  const [open, setOpen] = useState<ShowcaseItem | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [featured, ...rest] = showcase;

  const openItem = (item: ShowcaseItem, el: HTMLElement) => {
    triggerRef.current = el;
    setOpen(item);
  };
  const close = useCallback(() => {
    setOpen(null);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 50);
  }, []);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="04"
          label="Projects"
          id="projects-title"
          title={[{ text: "Interfaces crafted" }, { text: "to be used — and loved.", className: accent }]}
          breakBefore={[1]}
          aside={
            <p data-reveal className="text-[1.02rem] leading-relaxed text-muted">
              Dashboards, storefronts, landing pages, apps and email — live walkthroughs of the interfaces themselves.
              Hover a screen to tilt it, or open one for the full story.
            </p>
          }
        />

        <div className="mt-16 md:mt-24">
          <ShowcaseCard item={featured} index={0} featured onOpen={openItem} />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8">
          {rest.map((item, i) => (
            <ShowcaseCard key={item.slug} item={item} index={i + 1} onOpen={openItem} className={i % 2 === 1 ? "md:mt-16" : ""} />
          ))}
        </div>
      </div>

      <ShowcaseDialog item={open} onClose={close} />
    </section>
  );
}

function ShowcaseCard({
  item,
  index,
  featured,
  className,
  onOpen,
}: {
  item: ShowcaseItem;
  index: number;
  featured?: boolean;
  className?: string;
  onOpen: (item: ShowcaseItem, el: HTMLElement) => void;
}) {
  const [a, b] = item.accent;
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = tiltRef.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-ny * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(nx * 9).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      data-reveal
      aria-labelledby={`work-${item.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(
        "glow-border glass group/work relative rounded-[30px] p-3 sm:p-4 md:p-5",
        featured && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-6",
        className,
      )}
      style={{ "--gb": a, "--gb-2": b, "--gb-speed": `${8 + index}s`, "--gb-halo": "0.3" } as CSSProperties}
    >
      {/* Ambient colour wash sampled from the design */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-50 transition-opacity duration-700 group-hover/work:opacity-90"
        style={{ background: `radial-gradient(80% 60% at 20% 0%, ${a}22, transparent 70%), radial-gradient(70% 60% at 100% 100%, ${b}1c, transparent 70%)` }}
      />

      <button
        type="button"
        onClick={(e) => onOpen(item, e.currentTarget)}
        data-cursor="view"
        data-cursor-label="Open"
        aria-label={`Open project: ${item.title}`}
        className={cn("relative block w-full text-left [perspective:1400px]", featured && "lg:col-span-7")}
      >
        <div
          ref={tiltRef}
          className="relative transition-transform duration-[900ms] ease-[var(--ease-out)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transform-style:preserve-3d] [--gx:50%] [--gy:0%]"
        >
          <DeviceFrame item={item} />
        </div>
      </button>

      <div className={cn("relative px-2 pb-2 pt-6 md:px-3", featured && "lg:col-span-5 lg:px-0 lg:pt-0")}>
        <p className="eyebrow flex items-center gap-3 text-muted">
          <span className="font-mono" style={{ color: a }}>
            {number}
          </span>
          <span aria-hidden className="h-px w-6 bg-white/20" />
          {item.category}
        </p>
        <h3
          id={`work-${item.slug}`}
          className={cn(
            "mt-4 font-display font-medium leading-[1.02] tracking-[-0.035em] text-metal",
            featured ? "text-[clamp(1.9rem,3.4vw,3.2rem)]" : "text-[clamp(1.5rem,2.4vw,2.2rem)]",
          )}
        >
          {item.title}
        </h3>
        <p className={cn("mt-4 leading-relaxed text-fg/80", featured ? "text-[1.05rem]" : "text-[0.95rem]")}>{item.tagline}</p>
        {featured && <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{item.description}</p>}

        {featured && (
          <ul className="mt-6 grid gap-2.5">
            {item.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-start gap-3 text-[0.9rem] text-fg/80">
                <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45" style={{ background: a, boxShadow: `0 0 10px ${a}` }} />
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2" aria-label="Tags">
            {item.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[0.66rem] text-fg/70">
                {t}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={(e) => onOpen(item, e.currentTarget)}
            data-cursor="link"
            className="group/btn inline-flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-fg/85 transition-colors hover:text-fg"
          >
            <span className="relative">
              View project
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-100 transition-transform duration-500 group-hover/btn:origin-left group-hover/btn:scale-x-0" style={{ background: a }} />
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}

/** Modern glass device frame around the walkthrough clip. */
function DeviceFrame({ item, large }: { item: ShowcaseItem; large?: boolean }) {
  const [a, b] = item.accent;
  const Icon = frameIcon[item.frame];
  return (
    <div
      className="relative overflow-hidden rounded-[18px] border border-white/[0.12] bg-[#0d1014] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.03)_inset]"
      style={{ boxShadow: `0 40px 90px -35px ${a}66, 0 30px 60px -30px rgba(0,0,0,0.9)` }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.035] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="size-2.5 rounded-full bg-[#28c840]/90" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-2 rounded-full border border-white/[0.07] bg-black/30 px-3 py-1 font-mono text-[0.62rem] text-fg/60">
          <Icon aria-hidden className="size-3 shrink-0" style={{ color: a }} />
          <span className="truncate">{item.title}</span>
        </span>
        <span className="hidden items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-fg/50 sm:flex">
          <span className="relative flex size-1.5">
            <span className="animate-pulse-ring absolute inset-0 rounded-full" style={{ background: b }} />
            <span className="relative size-1.5 rounded-full" style={{ background: b }} />
          </span>
          Live
        </span>
      </div>
      {/* Screen */}
      <div className="relative overflow-hidden" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
        <WorkVideo item={item} controls={large} />
        {/* glass glare follows the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-soft-light"
          style={{ background: "radial-gradient(70% 55% at var(--gx,50%) var(--gy,0%), rgba(255,255,255,0.55), transparent 60%)" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.35)]" />
      </div>
    </div>
  );
}

/** Plays only while on screen; reduced-motion users see the poster (and can play in the dialog). */
function WorkVideo({ item, controls }: { item: ShowcaseItem; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (prefersReducedMotion() && !controls) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [controls]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover/work:scale-[1.025]"
      poster={`/work/${item.slug}.webp`}
      muted
      loop
      playsInline
      preload="none"
      controls={controls}
      aria-label={`Walkthrough of ${item.title}`}
    >
      <source src={`/work/${item.slug}.webm`} type="video/webm" />
      <source src={`/work/${item.slug}.mp4`} type="video/mp4" />
    </video>
  );
}

function ShowcaseDialog({ item, onClose }: { item: ShowcaseItem | null; onClose: () => void }) {
  const { lockScroll, unlockScroll } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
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
  }, [item, lockScroll, unlockScroll, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="work-backdrop"
          className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-ink/80 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <div className="flex min-h-full items-start justify-center px-3 py-6 md:px-8 md:py-12">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-dialog-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.7, ease: easeOutExpo }}
              className="glow-border glass relative w-full max-w-5xl rounded-[30px] p-3 md:p-5"
              style={{ "--gb": item.accent[0], "--gb-2": item.accent[1] } as CSSProperties}
            >
              <DeviceFrame item={item} large />

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project"
                data-cursor="button"
                className="absolute -right-2 -top-2 z-10 grid size-11 place-items-center rounded-full border border-white/20 bg-ink/80 backdrop-blur transition-colors hover:border-teal hover:bg-teal hover:text-on-teal md:-right-4 md:-top-4"
              >
                <X className="size-4" aria-hidden />
              </button>

              <div className="grid gap-8 px-3 pb-4 pt-8 md:grid-cols-12 md:px-5 md:pb-6">
                <div className="md:col-span-7">
                  <p className="eyebrow" style={{ color: item.accent[0] }}>
                    {item.category}
                  </p>
                  <h3 id="work-dialog-title" className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-medium leading-[1] tracking-[-0.04em] text-metal">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-[1.02rem] leading-relaxed text-fg/85">{item.description}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-teal-bright hover:underline"
                    >
                      Visit live project <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
                <div className="md:col-span-5">
                  <p className="eyebrow text-subtle">What&apos;s inside</p>
                  <ul className="mt-4 space-y-3">
                    {item.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[0.92rem] leading-snug text-fg/80">
                        <span
                          aria-hidden
                          className="mt-[0.45em] size-1.5 shrink-0 rotate-45"
                          style={{ background: item.accent[0], boxShadow: `0 0 10px ${item.accent[0]}` }}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full border border-white/12 px-3 py-1 font-mono text-[0.66rem] text-fg/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
