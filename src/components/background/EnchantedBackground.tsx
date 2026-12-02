"use client";

import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { isFinePointer, prefersReducedMotion } from "@/lib/utils";

/**
 * Site-wide living backdrop:
 *  - aurora ribbons (CSS, cheap radial gradients drifting slowly)
 *  - a canvas of twinkling stars + fireflies that wander and lean towards the pointer
 *  - occasional shooting stars
 *  - an "entrance wisp": a glowing sprite that sweeps across the page once the intro opens,
 *    shedding sparkle dust, then settles into a slow orbit as a quiet companion.
 * The loop pauses when the tab is hidden; reduced-motion users get a single static frame.
 */
export function EnchantedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { introDone } = useApp();
  const introRef = useRef(introDone);
  introRef.current = introDone;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = prefersReducedMotion();
    const fine = isFinePointer();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    // Pre-rendered glow sprites (much cheaper than shadowBlur per particle).
    const sprite = (rgb: string, size = 64) => {
      const c = document.createElement("canvas");
      c.width = c.height = size;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, `rgba(${rgb},1)`);
      grad.addColorStop(0.18, `rgba(${rgb},0.55)`);
      grad.addColorStop(0.45, `rgba(${rgb},0.12)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      return c;
    };
    const glowTeal = sprite("95,224,208");
    const glowViolet = sprite("196,181,253");
    const glowGold = sprite("255,226,160");
    const glowWhite = sprite("255,255,255");

    type Star = { x: number; y: number; r: number; tw: number; sp: number; depth: number };
    type Fly = { x: number; y: number; vx: number; vy: number; ph: number; r: number; sp: HTMLCanvasElement; depth: number };
    type Dust = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; sp: HTMLCanvasElement };
    type Shooter = { x: number; y: number; vx: number; vy: number; life: number; max: number };

    let stars: Star[] = [];
    let flies: Fly[] = [];
    const dust: Dust[] = [];
    const shooters: Shooter[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (w * h) / (1440 * 900);
      const starCount = Math.round(140 * Math.min(1.4, Math.max(0.45, area)));
      const flyCount = Math.round((fine ? 38 : 20) * Math.min(1.3, Math.max(0.6, area)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.25,
        tw: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 1.6,
        depth: 0.02 + Math.random() * 0.06,
      }));
      flies = Array.from({ length: flyCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        ph: Math.random() * Math.PI * 2,
        r: 5 + Math.random() * 9,
        sp: i % 5 === 0 ? glowViolet : i % 7 === 0 ? glowGold : glowTeal,
        depth: 0.08 + Math.random() * 0.18,
      }));
    };
    resize();

    const pointer = { x: -9999, y: -9999, active: false };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => (pointer.active = false);

    // ── Entrance wisp: cubic bezier sweep across the viewport, then a lazy lissajous orbit.
    const wisp = { started: false, t0: 0, x: -100, y: -100, trail: [] as Array<{ x: number; y: number }> };
    const bez = (t: number, a: number, b: number, c: number, d: number) =>
      (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
    const SWEEP = 3.4;

    const emitDust = (x: number, y: number, n: number, spread = 1) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = (0.2 + Math.random() * 1.1) * spread;
        const max = 50 + Math.random() * 60;
        dust.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s + 0.25,
          life: max,
          max,
          r: 2 + Math.random() * 5,
          sp: Math.random() < 0.3 ? glowGold : Math.random() < 0.5 ? glowViolet : glowTeal,
        });
      }
      if (dust.length > 420) dust.splice(0, dust.length - 420);
    };

    let raf = 0;
    let last = performance.now();
    let nextShooter = last + 2500 + Math.random() * 3000;
    let running = true;

    const drawSprite = (sp: HTMLCanvasElement, x: number, y: number, r: number, a: number) => {
      ctx.globalAlpha = a;
      ctx.drawImage(sp, x - r, y - r, r * 2, r * 2);
    };

    const frame = (now: number) => {
      const dt = Math.min(48, now - last) / 16.67;
      last = now;
      const time = now / 1000;
      const scroll = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // Stars — parallax with scroll, twinkle.
      for (const s of stars) {
        const y = (((s.y - scroll * s.depth) % h) + h) % h;
        const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time * s.sp + s.tw));
        ctx.globalAlpha = a * 0.75;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(s.x, y, s.r, s.r);
        if (s.r > 1.15 && a > 0.92) drawSprite(glowWhite, s.x, y, 6, 0.35);
      }

      // Fireflies — wander, breathe, lean towards the pointer.
      for (const f of flies) {
        f.ph += 0.012 * dt;
        f.vx += Math.cos(f.ph * 1.3 + f.r) * 0.006 * dt;
        f.vy += Math.sin(f.ph) * 0.006 * dt;
        if (pointer.active) {
          const dx = pointer.x - f.x;
          const dy = pointer.y - f.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 260 * 260) {
            const k = (1 - Math.sqrt(d2) / 260) * 0.018;
            f.vx += dx * k * 0.02 * dt;
            f.vy += dy * k * 0.02 * dt;
          }
        }
        f.vx *= 0.985;
        f.vy *= 0.985;
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.x < -20) f.x = w + 20;
        if (f.x > w + 20) f.x = -20;
        if (f.y < -20) f.y = h + 20;
        if (f.y > h + 20) f.y = -20;
        const y = (((f.y - scroll * f.depth) % (h + 40)) + h + 40) % (h + 40) - 20;
        const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(f.ph * 2.2));
        drawSprite(f.sp, f.x, y, f.r * (0.8 + pulse * 0.4), 0.55 * pulse);
      }

      // Shooting stars.
      if (now > nextShooter && shooters.length < 2) {
        const fromLeft = Math.random() < 0.5;
        const sp = 9 + Math.random() * 6;
        shooters.push({
          x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
          y: Math.random() * h * 0.45,
          vx: fromLeft ? sp : -sp,
          vy: sp * (0.35 + Math.random() * 0.25),
          life: 70,
          max: 70,
        });
        nextShooter = now + 4500 + Math.random() * 6500;
      }
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
        const a = Math.max(0, Math.sin((s.life / s.max) * Math.PI));
        const tail = 14;
        const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail);
        grad.addColorStop(0, `rgba(255,255,255,${0.9 * a})`);
        grad.addColorStop(0.3, `rgba(127,243,227,${0.45 * a})`);
        grad.addColorStop(1, "rgba(127,243,227,0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail);
        ctx.stroke();
        drawSprite(glowWhite, s.x, s.y, 10, a);
        if (s.life <= 0 || s.x < -300 || s.x > w + 300 || s.y > h + 300) shooters.splice(i, 1);
      }

      // Entrance wisp.
      if (introRef.current) {
        if (!wisp.started) {
          wisp.started = true;
          wisp.t0 = now;
        }
        const t = (now - wisp.t0) / 1000;
        let x: number;
        let y: number;
        if (t < SWEEP) {
          // ease-in-out progress along a swooping curve: enters bottom-left, loops over the name, exits right.
          const p = t / SWEEP;
          const e = p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2;
          x = bez(e, -0.08 * w, 0.25 * w, 0.95 * w, 0.82 * w);
          y = bez(e, 0.92 * h, -0.05 * h, 0.75 * h, 0.22 * h);
          emitDust(x, y, 3, 1);
        } else {
          // settle into a lazy figure-of-eight in the upper-right quadrant.
          const k = t - SWEEP;
          const blend = Math.min(1, k / 1.6);
          const ox = 0.82 * w;
          const oy = 0.22 * h;
          const tx = 0.74 * w + Math.sin(k * 0.23) * 0.16 * w;
          const ty = 0.3 * h + Math.sin(k * 0.46) * 0.12 * h;
          x = ox + (tx - ox) * blend;
          y = oy + (ty - oy) * blend - scroll * 0.06;
          if (Math.random() < 0.35 * dt) emitDust(x, y, 1, 0.5);
        }
        wisp.x = x;
        wisp.y = y;
        wisp.trail.push({ x, y });
        if (wisp.trail.length > 26) wisp.trail.shift();
        for (let i = 0; i < wisp.trail.length; i++) {
          const p = wisp.trail[i];
          const k = i / wisp.trail.length;
          drawSprite(glowTeal, p.x, p.y, 4 + k * 14, k * 0.35);
        }
        const flicker = 0.85 + Math.sin(time * 9) * 0.08 + Math.sin(time * 23) * 0.05;
        drawSprite(glowViolet, x, y, 46 * flicker, 0.35);
        drawSprite(glowTeal, x, y, 26 * flicker, 0.9);
        drawSprite(glowWhite, x, y, 9, 1);
      }

      // Sparkle dust.
      for (let i = dust.length - 1; i >= 0; i--) {
        const d = dust[i];
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.97;
        d.vy = d.vy * 0.97 + 0.012 * dt;
        d.life -= dt;
        const a = d.life / d.max;
        drawSprite(d.sp, d.x, d.y, d.r * a + 1, a * 0.9);
        if (a > 0.6 && Math.random() < 0.08) {
          ctx.globalAlpha = a;
          ctx.fillStyle = "#fff";
          ctx.fillRect(d.x - 0.5, d.y - 3, 1, 6);
          ctx.fillRect(d.x - 3, d.y - 0.5, 6, 1);
        }
        if (d.life <= 0) dust.splice(i, 1);
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (running) raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      // One calm, static frame.
      ctx.globalCompositeOperation = "lighter";
      for (const s of stars) {
        ctx.globalAlpha = 0.5;
        ctx.fillStyle = "#fff";
        ctx.fillRect(s.x, s.y, s.r, s.r);
      }
      for (const f of flies) drawSprite(f.sp, f.x, f.y, f.r, 0.35);
      ctx.globalAlpha = 1;
      const onResize = () => resize();
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Aurora ribbons */}
      <div
        className="aurora-blob absolute -left-[20%] -top-[30%] h-[80vmax] w-[80vmax] rounded-full opacity-70 [--ad-speed:34s]"
        style={{ background: "radial-gradient(closest-side, rgba(43,191,174,0.20), rgba(43,191,174,0.05) 55%, transparent)" }}
      />
      <div
        className="aurora-blob absolute -right-[25%] top-[10%] h-[75vmax] w-[75vmax] rounded-full opacity-70 [--ad-delay:-12s] [--ad-speed:40s]"
        style={{ background: "radial-gradient(closest-side, rgba(139,92,246,0.18), rgba(139,92,246,0.04) 55%, transparent)" }}
      />
      <div
        className="aurora-blob absolute -bottom-[35%] left-[15%] h-[70vmax] w-[90vmax] rounded-full opacity-60 [--ad-delay:-22s] [--ad-speed:46s]"
        style={{ background: "radial-gradient(closest-side, rgba(56,120,255,0.14), rgba(56,120,255,0.03) 55%, transparent)" }}
      />
      {/* Faint perspective grid near the horizon */}
      <div className="absolute inset-x-0 bottom-0 h-[45vh] opacity-[0.35] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(600px)_rotateX(62deg)] [transform-origin:bottom] bg-[linear-gradient(to_right,rgba(127,243,227,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(127,243,227,0.10)_1px,transparent_1px)] bg-[size:64px_64px]" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Vignette keeps text contrast high */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,6,7,0.65)_100%)]" />
    </div>
  );
}
