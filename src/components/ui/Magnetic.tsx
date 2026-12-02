"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { cn, isFinePointer, prefersReducedMotion } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  /** 0 – 1: how far the element follows the pointer. */
  strength?: number;
  className?: string;
}

/** Pulls its child toward the pointer and springs back on leave (fine pointers only). */
export function Magnetic({ children, strength = 0.3, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || prefersReducedMotion()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left - Number(gsap.getProperty(el, "x")) + r.width / 2;
      const cy = r.top - Number(gsap.getProperty(el, "y")) + r.height / 2;
      xTo((e.clientX - cx) * strength);
      yTo((e.clientY - cy) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  return (
    <span ref={ref} data-magnetic className={cn("inline-flex will-change-transform", className)}>
      {children}
    </span>
  );
}
