"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Shared motion vocabulary — keep durations and eases consistent across the site. */
export const motion = {
  ease: {
    out: "expo.out",
    inOut: "expo.inOut",
    soft: "power3.out",
  },
  duration: {
    fast: 0.5,
    base: 1,
    slow: 1.4,
  },
} as const;

/** Framer Motion equivalent of expo.out */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export { gsap, ScrollTrigger };
