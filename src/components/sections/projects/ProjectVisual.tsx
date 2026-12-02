import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Deterministic pseudo-random so server and client render identically. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

interface ProjectVisualProps {
  project: Project;
  index: number;
  className?: string;
  /** Larger typographic treatment for the modal header. */
  large?: boolean;
}

/**
 * Generated artwork for projects without a supplied screenshot. It visualises the *idea* of the
 * work (never a fake UI of a real product) and is labelled as illustrative.
 */
export function ProjectVisual({ project, index, className, large }: ProjectVisualProps) {
  if (project.image) {
    return (
      <div className={cn("relative overflow-hidden bg-graphite-2", className)}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={large ? "(min-width: 1024px) 960px, 100vw" : "(min-width: 768px) 60vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-[#08090b]", className)} aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(43,191,174,0.16),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(130,150,170,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.035]">
        {project.visual === "grid" && <GridArt />}
        {project.visual === "bars" && <BarsArt />}
        {project.visual === "nodes" && <NodesArt />}
        {project.visual === "store" && <StoreArt />}
        {project.visual === "ledger" && <LedgerArt />}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08090b] via-[#08090b]/60 to-transparent" />

      <div className="absolute left-4 top-4 flex items-center gap-2 md:left-6 md:top-5">
        <span className="font-mono text-[0.62rem] tracking-[0.18em] text-teal">P/{String(index + 1).padStart(2, "0")}</span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/35">Illustrative visual</span>
      </div>

      {project.metric && (
        <p
          className={cn(
            "absolute bottom-4 left-4 font-display font-semibold leading-none tracking-[-0.06em] text-metal md:bottom-6 md:left-6",
            large ? "text-[clamp(4rem,10vw,8rem)]" : "text-[clamp(3rem,6.5vw,6rem)]",
          )}
        >
          {project.metric.value}
        </p>
      )}
    </div>
  );
}

function GridArt() {
  const cols = 18;
  const rows = 10;
  return (
    <div className="absolute inset-[12%_8%_18%_38%] grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const removed = rand(i + 3) < 0.3889;
        return (
          <span
            key={i}
            className={cn(
              "rounded-[2px] transition-all duration-700 ease-[var(--ease-out)]",
              removed
                ? "border border-dashed border-white/10 group-hover:border-transparent"
                : "bg-white/[0.09] group-hover:bg-teal/40",
            )}
            style={{ transitionDelay: `${(i % cols) * 18}ms` }}
          />
        );
      })}
    </div>
  );
}

function BarsArt() {
  const n = 22;
  return (
    <div className="absolute inset-[14%_6%_22%_6%]">
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="size-full">
      {Array.from({ length: n }, (_, i) => {
        const h = 60 + rand(i + 11) * 170;
        const after = h * 0.4;
        const x = 10 + i * (380 / n);
        return (
          <g key={i}>
            <rect x={x} y={300 - h} width={7} height={h} fill="rgba(255,255,255,0.07)" />
            <rect
              x={x}
              y={300 - after}
              width={7}
              height={after}
              fill="rgba(43,191,174,0.75)"
              className="origin-bottom transition-transform duration-700 [transform-box:fill-box] group-hover:scale-y-[0.6]"
              style={{ transitionDelay: `${i * 20}ms` }}
            />
          </g>
        );
      })}
      <path d="M0 60 C 120 70, 200 180, 400 200" fill="none" stroke="rgba(95,224,208,0.7)" strokeWidth="1.5" strokeDasharray="4 6" className="animate-dash" vectorEffect="non-scaling-stroke" />
    </svg>
    </div>
  );
}

function NodesArt() {
  const nodes = [
    { x: 60, y: 150, label: "Webhook" },
    { x: 180, y: 80, label: "API" },
    { x: 180, y: 220, label: "Queue" },
    { x: 310, y: 150, label: "Service" },
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [1, 2],
  ];
  return (
    <div className="absolute inset-[6%_4%_16%_30%]">
    <svg viewBox="0 0 380 300" className="size-full">
      {edges.map(([a, b], i) => {
        const p = nodes[a];
        const q = nodes[b];
        return (
          <path
            key={i}
            d={`M${p.x} ${p.y} C ${(p.x + q.x) / 2} ${p.y}, ${(p.x + q.x) / 2} ${q.y}, ${q.x} ${q.y}`}
            fill="none"
            stroke="rgba(43,191,174,0.55)"
            strokeWidth="1"
            strokeDasharray="3 6"
            className="animate-dash"
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={n.label} className="transition-transform duration-700 group-hover:-translate-y-1" style={{ transitionDelay: `${i * 60}ms` }}>
          <circle cx={n.x} cy={n.y} r="22" fill="#0d1012" stroke="rgba(255,255,255,0.18)" />
          <circle cx={n.x} cy={n.y} r="4" fill="#2bbfae" />
          <text x={n.x} y={n.y + 40} textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="monospace" letterSpacing="1.5">
            {n.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
    </div>
  );
}

function StoreArt() {
  return (
    <div className="absolute inset-[13%_7%_14%_32%] rounded-lg border border-white/10 bg-[#0c0f11] shadow-[0_30px_80px_rgba(0,0,0,0.6)] transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:-translate-y-2">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-white/20" />
        <span className="size-1.5 rounded-full bg-teal/70" />
        <span className="ml-3 h-2 w-1/3 rounded-full bg-white/[0.06]" />
      </div>
      <div className="grid grid-cols-3 gap-2.5 p-3 md:gap-3 md:p-4">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="space-y-1.5">
            <div
              className={cn(
                "aspect-[4/3] rounded-[4px] transition-colors duration-700",
                i === 1 ? "bg-teal/30 group-hover:bg-teal/50" : "bg-white/[0.06] group-hover:bg-white/[0.09]",
              )}
              style={{ transitionDelay: `${i * 60}ms` }}
            />
            <div className="h-1.5 w-3/4 rounded-full bg-white/[0.08]" />
            <div className="h-1.5 w-1/3 rounded-full bg-teal/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

function LedgerArt() {
  return (
    <div className="absolute inset-[16%_5%_20%_32%] flex flex-col gap-2 font-mono text-[0.55rem] text-white/30">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className={cn(
            "grid grid-cols-[2fr_1fr_1fr_1.4fr] items-center gap-3 border-b border-white/[0.06] pb-2 transition-colors duration-500",
            i === 3 && "text-teal group-hover:text-teal-bright",
          )}
          style={{ transitionDelay: `${i * 40}ms` }}
        >
          <span className="h-1.5 rounded-full bg-current opacity-60" style={{ width: `${55 + rand(i) * 45}%` }} />
          <span className="h-1.5 rounded-full bg-current opacity-40" style={{ width: `${40 + rand(i + 5) * 60}%` }} />
          <span className="h-1.5 rounded-full bg-current opacity-40" style={{ width: `${30 + rand(i + 9) * 70}%` }} />
          <span className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-teal/60 transition-[width] duration-700 ease-[var(--ease-out)]"
              style={{ width: `${20 + rand(i + 21) * 70}%` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}
