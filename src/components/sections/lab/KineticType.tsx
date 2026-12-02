"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

const WORD = "INTERFACE";

/** Variable-font letters that gain weight and lift as the pointer approaches. */
export function KineticType({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !active || prefersReducedMotion()) return;
    const letters = lettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const state = letters.map(() => ({ w: 300, y: 0 }));
    const pointer = { x: -9999, y: -9999, inside: false };
    let raf = 0;
    let t0 = performance.now();

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
    };
    const onLeave = () => {
      pointer.inside = false;
    };

    const loop = (t: number) => {
      const idle = !pointer.inside;
      letters.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        let target = 300;
        let lift = 0;
        if (idle) {
          // Gentle wave when untouched.
          const phase = (t - t0) * 0.0022 - i * 0.55;
          const wave = (Math.sin(phase) + 1) / 2;
          target = 260 + wave * 420;
          lift = -wave * 6;
        } else {
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / 260);
          target = 200 + k * 700;
          lift = -k * 18;
        }
        const s = state[i];
        s.w += (target - s.w) * 0.14;
        s.y += (lift - s.y) * 0.14;
        el.style.fontVariationSettings = `"wght" ${s.w.toFixed(0)}`;
        el.style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0)`;
        el.style.color = s.w > 640 ? "var(--color-teal-bright)" : "";
      });
      raf = requestAnimationFrame(loop);
    };
    t0 = performance.now();
    raf = requestAnimationFrame(loop);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [active]);

  return (
    <div ref={rootRef} className="absolute inset-0 flex items-center justify-center px-6" data-cursor="image" data-cursor-label="Move">
      <p aria-label={WORD} className="flex font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-none tracking-[-0.02em] text-fg">
        {WORD.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden
            ref={(el) => {
              lettersRef.current[i] = el;
            }}
            className="inline-block transition-colors duration-300 will-change-transform"
            style={{ fontVariationSettings: '"wght" 300' }}
          >
            {c}
          </span>
        ))}
      </p>
    </div>
  );
}
