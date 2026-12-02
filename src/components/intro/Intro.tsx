"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { SplitText } from "@/components/ui/SplitText";
import { site } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { IntroMagic } from "./IntroMagic";

/**
 * ~2.6s cinematic opener: monogram → luminous line → name → curtain split.
 * Plays once per session; skipped for reduced motion (decided before paint in layout bootScript).
 */
export function Intro() {
  const { setIntroDone, lockScroll, unlockScroll } = useApp();
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || document.documentElement.dataset.intro !== "play") {
      setIntroDone(true);
      setMounted(false);
      return;
    }

    lockScroll();
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("jfs-intro", "1");
      } catch {
        /* storage unavailable */
      }
      document.documentElement.dataset.intro = "done";
      unlockScroll();
      setMounted(false);
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      tl.fromTo(".intro-mono .split-inner", { yPercent: 115, y: 0 }, { yPercent: 0, duration: 1, stagger: 0.08 }, 0.1)
        .fromTo(".intro-line", { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.inOut" }, 0.35)
        .fromTo(".intro-name .split-inner", { yPercent: 115, y: 0 }, { yPercent: 0, duration: 0.9, stagger: 0.018 }, 0.8)
        .fromTo(".intro-meta", { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.05)
        .addLabel("exit", 2.5)
        .to(".intro-content", { autoAlpha: 0, y: -14, duration: 0.45, ease: "power2.in" }, "exit")
        .to(".intro-skip", { autoAlpha: 0, duration: 0.3 }, "exit")
        .call(() => setIntroDone(true), [], "exit+=0.3")
        .to(".intro-line", { scaleX: 0, transformOrigin: "100% 50%", duration: 0.9, ease: "expo.inOut" }, "exit+=0.1")
        .to(".intro-panel-top", { yPercent: -100, duration: 1.1, ease: "expo.inOut" }, "exit+=0.25")
        .to(".intro-panel-bottom", { yPercent: 100, duration: 1.1, ease: "expo.inOut" }, "exit+=0.25");
      tlRef.current = tl;
    }, root);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      ctx.revert();
      tlRef.current = null;
      if (!finished) unlockScroll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function skip() {
    const tl = tlRef.current;
    if (tl && tl.time() < tl.labels.exit) tl.seek("exit").timeScale(1.6).play();
  }

  if (!mounted) return null;

  return (
    <div ref={rootRef} className="intro-root fixed inset-0 z-[110] items-center justify-center">
      <div className="intro-panel-top absolute inset-x-0 top-0 h-1/2 bg-ink bg-[radial-gradient(ellipse_60%_90%_at_50%_100%,rgba(139,92,246,0.16),transparent_70%)]" />
      <div className="intro-panel-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink bg-[radial-gradient(ellipse_60%_90%_at_50%_0%,rgba(43,191,174,0.16),transparent_70%)]" />
      <IntroMagic className="intro-content pointer-events-none absolute inset-0" />

      <div
        aria-hidden
        className="intro-line absolute inset-x-0 top-1/2 h-px origin-left bg-gradient-to-r from-transparent via-teal to-transparent shadow-[0_0_24px_2px_rgba(43,191,174,0.55)]"
      />

      <div className="intro-content pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-x-0 bottom-1/2 mb-6 flex justify-center md:mb-8">
          <SplitText
            mode="manual"
            chars
            text={site.initials}
            className="intro-mono font-display text-[clamp(4.5rem,15vw,11rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
            innerClassName="text-aurora"
          />
          <span className="intro-mono overflow-hidden self-end pb-[0.7em] text-[clamp(1rem,3vw,2rem)] leading-none">
            <span className="split-inner inline-block text-teal">●</span>
          </span>
        </div>
        <div className="absolute inset-x-0 top-1/2 mt-6 flex flex-col items-center gap-3 px-6 text-center md:mt-8">
          <SplitText
            mode="manual"
            text={site.name}
            className="intro-name font-display text-[clamp(0.95rem,2.2vw,1.35rem)] font-medium uppercase tracking-[0.32em] text-fg"
          />
          <p className="intro-meta eyebrow text-muted">{site.role} — Portfolio {new Date().getFullYear()}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={skip}
        data-cursor="link"
        className="intro-skip eyebrow absolute bottom-6 right-6 z-10 rounded-full border border-white/15 px-4 py-2.5 text-fg/80 transition-colors hover:border-teal hover:text-fg md:bottom-10 md:right-10"
      >
        Skip intro
      </button>
    </div>
  );
}
