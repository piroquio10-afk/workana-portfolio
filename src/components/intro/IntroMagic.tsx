"use client";

import { useEffect, useRef } from "react";

/**
 * Canvas flourish for the opener: a glowing wisp spirals in around the monogram trailing stardust,
 * then bursts into a ring of sparkles just as the name appears (~1.1s). Self-terminates after ~3.2s.
 */
export function IntroMagic({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const glow = (rgb: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d")!;
      const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, `rgba(${rgb},1)`);
      gr.addColorStop(0.2, `rgba(${rgb},0.6)`);
      gr.addColorStop(0.5, `rgba(${rgb},0.12)`);
      gr.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
      return c;
    };
    const sprites = [glow("95,224,208"), glow("196,181,253"), glow("255,226,160")];
    const white = glow("255,255,255");

    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; s: HTMLCanvasElement };
    const ps: P[] = [];
    const cx = w / 2;
    const cy = h / 2 - Math.min(90, h * 0.09);
    const R = Math.min(w, h) * 0.34;
    const t0 = performance.now();
    let burst = false;
    let raf = 0;

    const spawn = (x: number, y: number, n: number, speed: number, life = 60) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = speed * (0.3 + Math.random());
        const max = life * (0.6 + Math.random() * 0.8);
        ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: max, max, r: 2 + Math.random() * 6, s: sprites[(Math.random() * 3) | 0] });
      }
    };

    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      if (t < 1.15) {
        // spiral in: 1.6 turns, radius shrinking to the monogram
        const p = t / 1.15;
        const e = 1 - (1 - p) ** 3;
        const ang = -Math.PI * 0.75 + e * Math.PI * 3.2;
        const rad = R * (1 - e * 0.62);
        const x = cx + Math.cos(ang) * rad * 1.35;
        const y = cy + Math.sin(ang) * rad * 0.6;
        spawn(x, y, 4, 0.8, 55);
        ctx.globalAlpha = 0.5;
        ctx.drawImage(sprites[1], x - 50, y - 50, 100, 100);
        ctx.globalAlpha = 1;
        ctx.drawImage(sprites[0], x - 24, y - 24, 48, 48);
        ctx.drawImage(white, x - 8, y - 8, 16, 16);
      } else if (!burst) {
        burst = true;
        const x = cx + Math.cos(-Math.PI * 0.75 + Math.PI * 3.2) * R * 0.38 * 1.35;
        const y = cy + Math.sin(-Math.PI * 0.75 + Math.PI * 3.2) * R * 0.38 * 0.6;
        spawn(x, y, 50, 4.2, 80);
        spawn(cx, cy, 70, 5.5, 90);
      }

      for (let i = ps.length - 1; i >= 0; i--) {
        const q = ps[i];
        q.x += q.vx;
        q.y += q.vy;
        q.vx *= 0.955;
        q.vy = q.vy * 0.955 + 0.03;
        q.life -= 1;
        const a = Math.max(0, q.life / q.max);
        ctx.globalAlpha = a;
        const r = q.r * a + 1.5;
        ctx.drawImage(q.s, q.x - r * 2, q.y - r * 2, r * 4, r * 4);
        if (a > 0.5 && Math.random() < 0.12) {
          ctx.fillStyle = "#fff";
          ctx.fillRect(q.x - 0.5, q.y - 4, 1, 8);
          ctx.fillRect(q.x - 4, q.y - 0.5, 8, 1);
        }
        if (q.life <= 0) ps.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      if (t < 3.4) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
