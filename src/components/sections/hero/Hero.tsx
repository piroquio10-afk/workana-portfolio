"use client";

import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type MouseEvent } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { Availability } from "@/components/ui/Availability";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { SplitText } from "@/components/ui/SplitText";
import { heroStats, site } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils";
import { ParticleField } from "./ParticleField";

export function Hero() {
  const { introDone, scrollTo } = useApp();
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Entrance choreography — starts as the intro curtain opens.
  useEffect(() => {
    const root = rootRef.current;
    if (!introDone || !root) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".hero-name .split-inner", { yPercent: 0 });
        gsap.set(".hero-fade", { autoAlpha: 1 });
        gsap.set(".hero-portrait-mask", { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.set(".hero-line", { scaleX: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.15 });
      tl.fromTo(
        ".hero-portrait-mask",
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut" },
        0,
      )
        .fromTo(".hero-portrait-img", { scale: 1.4 }, { scale: 1.12, duration: 2.4 }, 0)
        .fromTo(".hero-name .split-inner", { yPercent: 115, y: 0 }, { yPercent: 0, duration: 1.5, stagger: 0.028 }, 0.25)
        .fromTo(".hero-line", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "expo.inOut" }, 0.35)
        .fromTo(".hero-fade", { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.07 }, 0.75);

      // Scroll-linked depth.
      gsap.to(".hero-portrait-img", {
        yPercent: 9,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-name", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-bg", {
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, [introDone]);

  // Pointer parallax + moving light on the portrait.
  useEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    if (!root || !frame || !isFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(frame, "x", { duration: 1.2, ease: "power3.out" });
    const yTo = gsap.quickTo(frame, "y", { duration: 1.2, ease: "power3.out" });
    const rTo = gsap.quickTo(frame, "rotationY", { duration: 1.2, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xTo(nx * -18);
      yTo(ny * -14);
      rTo(nx * 4);
      const r = frame.getBoundingClientRect();
      frame.style.setProperty("--lx", `${((e.clientX - r.left) / r.width) * 100}%`);
      frame.style.setProperty("--ly", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  const jump = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollTo(`#${id}`);
  };

  return (
    <section
      id="home"
      ref={rootRef}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-10 pt-24 md:pt-28"
    >
      {/* Background */}
      <div aria-hidden className="hero-bg pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:clamp(56px,8vw,120px)_clamp(56px,8vw,120px)] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
        <div className="animate-drift-a absolute -right-[10%] top-[5%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(43,191,174,0.16)_0%,rgba(43,191,174,0.04)_35%,transparent_65%)]" />
        <div className="animate-drift-b absolute -left-[20%] bottom-[-30%] size-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(120,140,160,0.12)_0%,transparent_60%)]" />
        <ParticleField className="absolute inset-0 size-full" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-x relative flex flex-1 flex-col">
        {/* Meta row */}
        <div className="hero-fade flex flex-wrap items-center justify-between gap-4">
          <Availability />
          <p className="eyebrow hidden text-muted md:block">
            {site.sectors.join(" · ")} — since {site.careerStartYear}
          </p>
        </div>

        {/* Name */}
        <div className="relative z-10 mt-8 md:mt-12">
          <p className="hero-fade eyebrow mb-5 flex items-center gap-3 text-teal">
            <span aria-hidden className="h-px w-10 bg-teal" />
            {site.role}
          </p>
          <h1 id="hero-title" className="hero-name font-display font-semibold leading-[0.86] tracking-[-0.055em]">
            <SplitText
              mode="manual"
              chars
              text={[
                { text: site.nameLines[0] },
                { text: "Dos", className: "font-serif italic font-normal tracking-[-0.03em] pr-[0.06em] text-teal-metal!" },
                { text: "Santos" },
              ]}
              breakBefore={[1]}
              className="block text-[clamp(3.2rem,15vw,7rem)] sm:text-[clamp(3.4rem,10.5vw,8rem)] lg:text-[clamp(5rem,8.4vw,10.5rem)]"
              innerClassName="text-metal"
            />
          </h1>
        </div>

        {/* Body + portrait */}
        <div className="relative mt-8 grid flex-1 grid-cols-12 gap-x-4 gap-y-10 md:gap-x-6 lg:-mt-[6.2vw]">
          <div className="col-span-12 flex flex-col justify-end md:col-span-7 lg:col-span-6 lg:justify-start lg:pt-[9.5vw]">
            <span aria-hidden className="hero-line mb-8 block h-px w-full origin-left bg-gradient-to-r from-teal via-white/20 to-transparent" />
            <p className="hero-fade max-w-xl font-display text-[clamp(1.25rem,2vw,1.75rem)] font-medium leading-[1.2] tracking-[-0.02em] text-fg">
              {site.statement}
            </p>
            <p className="hero-fade mt-5 max-w-lg text-[0.98rem] leading-relaxed text-muted">{site.description}</p>
            <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" onClick={(e) => jump(e, "projects")} icon={<ArrowUpRight aria-hidden />}>
                Explore my work
              </ButtonLink>
              <ButtonLink href={site.resume.href} download={site.resume.fileName} variant="ghost" icon={<Download aria-hidden />}>
                Download resume
              </ButtonLink>
              <ButtonLink href="#contact" onClick={(e) => jump(e, "contact")} variant="quiet" className="px-3">
                Contact me
              </ButtonLink>
            </div>
          </div>

          {/* Portrait */}
          <div className="order-first col-span-12 md:order-none md:col-span-5 lg:col-span-5 lg:col-start-8">
            <figure className="hero-portrait relative mx-auto w-full max-w-[520px] [perspective:1200px] md:ml-auto md:mr-0">
              <div ref={frameRef} className="relative will-change-transform [--lx:30%] [--ly:30%]">
                <div className="relative aspect-[6/5] overflow-hidden rounded-[6px] bg-graphite-2 sm:aspect-[5/4] md:aspect-[4/5]">
                  <div className="hero-portrait-mask absolute inset-0 overflow-hidden" data-cursor="image" data-cursor-label="Hello">
                    <Image
                      src={site.portrait.src}
                      alt={site.portrait.alt}
                      fill
                      priority
                      quality={85}
                      sizes="(min-width: 1024px) 40vw, (min-width: 768px) 42vw, 92vw"
                      className="hero-portrait-img object-cover object-[50%_38%] [filter:saturate(0.82)_contrast(1.06)_brightness(0.94)]"
                    />
                    {/* Lighting treatment — overlays only, the photograph itself is untouched */}
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_var(--lx)_var(--ly),rgba(255,255,255,0.10),transparent_55%)] mix-blend-soft-light" />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(43,191,174,0.22)_0%,transparent_32%)] mix-blend-soft-light" />
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,6,7,0.85)_0%,rgba(5,6,7,0.15)_38%,transparent_60%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_4px)]" />
                  </div>
                  <div className="hero-fade pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-5 md:bottom-5">
                    <p className="eyebrow whitespace-nowrap text-fg/90">Fig. 01 — {site.initials}</p>
                    <p className="eyebrow hidden text-right text-muted xl:block">{site.sectors.join(" / ")}</p>
                  </div>
                </div>
                {/* Frame brackets */}
                <span aria-hidden className="hero-fade pointer-events-none absolute -left-3 -top-3 size-6 border-l border-t border-teal" />
                <span aria-hidden className="hero-fade pointer-events-none absolute -right-3 -top-3 size-6 border-r border-t border-white/30" />
                <span aria-hidden className="hero-fade pointer-events-none absolute -bottom-3 -left-3 size-6 border-b border-l border-white/30" />
                <span aria-hidden className="hero-fade pointer-events-none absolute -bottom-3 -right-3 size-6 border-b border-r border-teal" />
              </div>
              <figcaption className="sr-only">{site.portrait.alt}</figcaption>
            </figure>
          </div>
        </div>

        {/* Stats */}
        <dl className="mt-14 grid grid-cols-2 border-t border-white/[0.08] md:mt-16 lg:grid-cols-4">
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className="hero-fade flex flex-col gap-2 border-white/[0.08] py-5 pr-4 odd:border-r lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <dt className="max-w-[16rem] text-[0.76rem] leading-snug text-muted">{stat.label}</dt>
              <dd className="order-first font-display text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.04em] tabular-nums">
                <CountUp
                  value={stat.value}
                  decimals={stat.decimals}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  play={introDone}
                  className={i === 0 ? "text-metal" : "text-fg"}
                />
              </dd>
            </div>
          ))}
        </dl>

        <a
          href="#expertise"
          onClick={(e) => jump(e, "expertise")}
          data-cursor="link"
          className="hero-fade group mt-8 hidden items-center gap-3 self-start text-muted transition-colors hover:text-fg md:inline-flex"
        >
          <span className="relative h-10 w-px overflow-hidden bg-white/10">
            <span className="animate-scroll-cue absolute inset-0 bg-teal" />
          </span>
          <span className="eyebrow">Scroll to explore</span>
          <ArrowDown className="size-3.5 transition-transform duration-500 group-hover:translate-y-1" aria-hidden />
        </a>
      </div>
    </section>
  );
}
