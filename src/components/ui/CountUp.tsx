"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

interface CountUpProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Start counting only when true (e.g. after the intro). */
  play?: boolean;
  /** Format with thousands separators. */
  grouping?: boolean;
  className?: string;
}

/** Counts to the exact supplied figure. Server-renders the final value (no layout shift, accurate for crawlers). */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "", play = true, grouping = false, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouping })}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !play || prefersReducedMotion()) return;
    const from = value >= 1000 ? value - 12 : 0;
    const state = { n: from };
    el.textContent = format(from);
    const tween = gsap.to(state, {
      n: value,
      duration: 2.2,
      ease: "expo.out",
      onUpdate: () => {
        el.textContent = format(state.n);
      },
      onComplete: () => {
        el.textContent = format(value);
      },
    });
    return () => {
      tween.kill();
      el.textContent = format(value);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, value]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}
