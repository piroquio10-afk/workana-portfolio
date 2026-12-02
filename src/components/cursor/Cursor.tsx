"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Custom cursor: a precise dot, an inertial ring, context labels and a short luminous trail.
 *
 * Elements opt into behaviours with data attributes — no React state is touched per frame:
 *   data-cursor="link | button | nav | view | image | hidden"
 *   data-cursor-label="View project"
 *   data-magnetic            (ring is pulled toward the element's centre)
 *
 * Disabled entirely on touch / coarse pointers. Reduced motion removes inertia and trail.
 */

const INTERACTIVE = '[data-cursor], a, button, input, textarea, select, [role="button"], [role="tab"]';
const TRAIL_LIFE = 280;

export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const canvas = canvasRef.current;
    if (!root || !dot || !ring || !label || !canvas) return;

    const reduce = prefersReducedMotion();
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const pointer = { x: -200, y: -200 };
    const dotPos = { ...pointer };
    const ringPos = { ...pointer };
    let visible = false;
    let magnet: HTMLElement | null = null;
    let raf = 0;
    let trailDirty = false;
    const trail: Array<{ x: number; y: number; t: number }> = [];

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const resolve = (el: Element | null) => {
      const target = el?.closest<HTMLElement>(INTERACTIVE) ?? null;
      let mode = "default";
      let text = "";
      if (target) {
        const tag = target.tagName;
        if (target.dataset.cursor) mode = target.dataset.cursor;
        else if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") mode = "hidden";
        else mode = "link";
        text = target.dataset.cursorLabel ?? (mode === "view" ? "View project" : "");
      }
      magnet = (target?.closest<HTMLElement>("[data-magnetic]") ?? null) as HTMLElement | null;
      if (root.dataset.mode !== mode) root.dataset.mode = mode;
      if (label.textContent !== text) label.textContent = text;
      root.classList.toggle("has-label", text.length > 0);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!visible) {
        visible = true;
        dotPos.x = ringPos.x = pointer.x;
        dotPos.y = ringPos.y = pointer.y;
        root.classList.add("is-visible");
      }
      if (!reduce) trail.push({ x: pointer.x, y: pointer.y, t: performance.now() });
    };
    const onOver = (e: PointerEvent) => resolve(e.target as Element);
    const onDown = () => root.classList.add("is-down");
    const onUp = () => root.classList.remove("is-down");
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        visible = false;
        root.classList.remove("is-visible");
      }
    };
    let scrollQueued = false;
    const onScroll = () => {
      if (scrollQueued || !visible) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        scrollQueued = false;
        resolve(document.elementFromPoint(pointer.x, pointer.y));
      });
    };

    const loop = () => {
      const now = performance.now();
      const ringEase = reduce ? 1 : 0.17;
      const dotEase = reduce ? 1 : 0.65;

      let tx = pointer.x;
      let ty = pointer.y;
      if (magnet && magnet.isConnected) {
        const r = magnet.getBoundingClientRect();
        tx += (r.left + r.width / 2 - pointer.x) * 0.38;
        ty += (r.top + r.height / 2 - pointer.y) * 0.38;
      }

      dotPos.x += (pointer.x - dotPos.x) * dotEase;
      dotPos.y += (pointer.y - dotPos.y) * dotEase;
      ringPos.x += (tx - ringPos.x) * ringEase;
      ringPos.y += (ty - ringPos.y) * ringEase;

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      if (ctx && !reduce) {
        while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();
        if (trail.length > 48) trail.splice(0, trail.length - 48);
        if (trail.length > 1 || trailDirty) {
          ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
          ctx.lineCap = "round";
          for (let i = 1; i < trail.length; i++) {
            const a = 1 - (now - trail[i].t) / TRAIL_LIFE;
            const p = trail[i - 1];
            const c = trail[i];
            ctx.strokeStyle = `rgba(43, 191, 174, ${a * 0.14})`;
            ctx.lineWidth = 7 * a;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(c.x, c.y);
            ctx.stroke();
            ctx.strokeStyle = `rgba(160, 255, 240, ${a * 0.55})`;
            ctx.lineWidth = 1.4 * a;
            ctx.stroke();
          }
          trailDirty = trail.length > 1;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="cursor-root" data-mode="default" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-canvas" />
      <div ref={ringRef} className="cursor-ring">
        <div className="cursor-ring-inner" />
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot">
        <div className="cursor-dot-inner" />
      </div>
    </div>
  );
}
