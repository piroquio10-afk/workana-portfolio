"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * A duotone layer with the untouched photograph revealed through a soft cursor-following mask.
 * Only colour overlays and masks are used — the portrait itself is never altered.
 */
export function MaskReveal({ active }: { active: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !active) return;
    const reduce = prefersReducedMotion();
    const target = { x: 50, y: 40, r: 0 };
    const cur = { ...target };
    let raf = 0;

    const set = () => {
      root.style.setProperty("--mx", `${cur.x}%`);
      root.style.setProperty("--my", `${cur.y}%`);
      root.style.setProperty("--mr", `${cur.r}px`);
    };
    const loop = () => {
      const k = reduce ? 1 : 0.12;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      cur.r += (target.r - cur.r) * k;
      set();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 100;
      target.y = ((e.clientY - r.top) / r.height) * 100;
      target.r = Math.max(r.width, r.height) * 0.26;
    };
    const onLeave = () => {
      target.r = 0;
    };
    raf = requestAnimationFrame(loop);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerdown", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerdown", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [active]);

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 [--mr:0px] [--mx:50%] [--my:40%]"
      data-cursor="image"
      data-cursor-label="Reveal"
      style={{ touchAction: "pan-y" }}
    >
      {/* Duotone base */}
      <div className="absolute inset-0">
        <Image
          src={site.portrait.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_35%] [filter:grayscale(1)_contrast(1.15)_brightness(0.55)]"
        />
        <div className="absolute inset-0 bg-teal mix-blend-color opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(5,6,7,0.65)_1px,transparent_1.6px)] bg-[size:5px_5px]" />
      </div>
      {/* Original, revealed */}
      <div
        className="absolute inset-0"
        style={{
          WebkitMaskImage: "radial-gradient(circle var(--mr) at var(--mx) var(--my), #000 70%, transparent 100%)",
          maskImage: "radial-gradient(circle var(--mr) at var(--mx) var(--my), #000 70%, transparent 100%)",
        }}
      >
        <Image src={site.portrait.src} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_35%]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-graphite-2 to-transparent" />
    </div>
  );
}
