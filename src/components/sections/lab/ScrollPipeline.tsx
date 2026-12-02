"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

const STAGES = [
  { x: 70, label: "Client" },
  { x: 290, label: "Edge / CDN" },
  { x: 510, label: "Cache" },
  { x: 730, label: "API" },
  { x: 930, label: "Database" },
];
const PACKETS = 8;
/** Packets that are answered by the cache and never reach the API. */
const CACHE_HITS = new Set([1, 3, 4, 6]);

/** A request flow scrubbed by scroll: misses travel to the database, hits return from the cache. */
export function ScrollPipeline() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const packets = gsap.utils.toArray<SVGCircleElement>(".packet");
      if (reduce) {
        gsap.set(packets, { attr: { cx: (i: number) => (CACHE_HITS.has(i) ? 510 : 930) }, opacity: 1 });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 15%", scrub: 0.8 },
        defaults: { ease: "none" },
      });
      packets.forEach((p, i) => {
        const at = i * 0.35;
        tl.set(p, { opacity: 1 }, at);
        if (CACHE_HITS.has(i)) {
          tl.fromTo(p, { attr: { cx: 70 } }, { attr: { cx: 510 }, duration: 1.2 }, at)
            .to(p, { attr: { fill: "#5fe0d0", r: 7 }, duration: 0.1 }, at + 1.2)
            .to(p, { attr: { cx: 70 }, duration: 1.2 }, at + 1.3);
        } else {
          tl.fromTo(p, { attr: { cx: 70 } }, { attr: { cx: 930 }, duration: 2.2 }, at).to(
            p,
            { attr: { cx: 70 }, duration: 2.2 },
            at + 2.3,
          );
        }
      });
      tl.fromTo(".pipe-progress", { scaleX: 0, svgOrigin: "70 100" }, { scaleX: 1, duration: tl.duration() }, 0);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 flex flex-col justify-center px-4 pb-14 pt-24 md:px-10">
      <svg viewBox="0 0 1000 200" className="w-full overflow-visible" aria-hidden>
        <line x1="70" y1="100" x2="930" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <line className="pipe-progress" x1="70" y1="100" x2="930" y2="100" stroke="#2bbfae" strokeWidth="1.5" />
        {STAGES.map((s, i) => (
          <g key={s.label}>
            <rect x={s.x - 34} y={66} width={68} height={68} rx={14} fill="#0b0d0f" stroke={i === 2 ? "rgba(43,191,174,0.7)" : "rgba(255,255,255,0.16)"} />
            <circle cx={s.x} cy={100} r={i === 2 ? 6 : 4} fill={i === 2 ? "#2bbfae" : "rgba(255,255,255,0.5)"} />
            <text x={s.x} y={164} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="13" fontFamily="var(--font-jetbrains), monospace" letterSpacing="1.5">
              {s.label.toUpperCase()}
            </text>
          </g>
        ))}
        {Array.from({ length: PACKETS }, (_, i) => (
          <circle key={i} className="packet" cx={70} cy={100 + ((i % 3) - 1) * 12} r={5} fill="#eceef0" opacity={0} />
        ))}
      </svg>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#eceef0]" /> Cache miss → full round trip
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-teal-bright" /> Cache hit → served early
        </span>
      </div>
    </div>
  );
}
