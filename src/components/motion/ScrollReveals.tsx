"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * One orchestrator for all generic scroll reveals, so sections stay declarative:
 *   data-reveal                → fade + rise, batched with a stagger
 *   <SplitText mode="auto" />  → masked word slide-up when the heading enters
 * Sections with bespoke choreography (hero, timeline, lab) run their own timelines.
 */
export function ScrollReveals() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.fromTo(
            batch,
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09, overwrite: true },
          ),
      });

      gsap.utils.toArray<HTMLElement>('[data-split="auto"]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".split-inner"),
          { yPercent: 115, y: 0 },
          {
            yPercent: 0,
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
