"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/** Spring-loaded dot grid that parts around the pointer. Sleeps when settled. */
export function DotField({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active) return;
    const reduce = prefersReducedMotion();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GAP = 22;
    const RADIUS = 130;
    let w = 0;
    let h = 0;
    let dots: Array<{ ox: number; oy: number; x: number; y: number; vx: number; vy: number }> = [];
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let sleeping = true;

    const build = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP; y < h; y += GAP) for (let x = GAP; x < w; x += GAP) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        const dx = d.x - d.ox;
        const dy = d.y - d.oy;
        const disp = Math.min(1, Math.hypot(dx, dy) / 26);
        ctx.fillStyle = disp > 0.05 ? `rgba(95,224,208,${0.35 + disp * 0.65})` : "rgba(255,255,255,0.18)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.1 + disp * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      let energy = 0;
      for (const d of dots) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < RADIUS && dist > 0.01) {
          const f = (1 - dist / RADIUS) * 2.4;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.ox - d.x) * 0.08;
        d.vy += (d.oy - d.y) * 0.08;
        d.vx *= 0.78;
        d.vy *= 0.78;
        d.x += d.vx;
        d.y += d.vy;
        energy += Math.abs(d.vx) + Math.abs(d.vy);
      }
      draw();
      if (energy < 0.5 && pointer.x < -1000) {
        sleeping = true;
        return;
      }
      raf = requestAnimationFrame(step);
    };
    const wake = () => {
      if (!sleeping || reduce) return;
      sleeping = false;
      raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const ro = new ResizeObserver(build);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [active]);

  return <canvas ref={ref} className="absolute inset-0 size-full" style={{ touchAction: "pan-y" }} data-cursor="image" data-cursor-label="Disturb" />;
}
