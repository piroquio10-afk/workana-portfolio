"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { accent, SectionHeader } from "@/components/ui/SectionHeader";
import { DotField } from "./DotField";
import { KineticType } from "./KineticType";
import { LabCard } from "./LabCard";
import { MaskReveal } from "./MaskReveal";
import { ScrollPipeline } from "./ScrollPipeline";
import { useInView } from "./useInView";

// Three.js is only downloaded when the lab approaches the viewport.
const SignalCore = dynamic(() => import("./SignalCore"), { ssr: false });

export function MotionLab() {
  const coreRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const coreNear = useInView(coreRef, "400px");
  const coreIn = useInView(coreRef, "0px");
  const typeIn = useInView(typeRef);
  const maskIn = useInView(maskRef);
  const fieldIn = useInView(fieldRef);

  return (
    <section id="lab" aria-labelledby="lab-title" className="relative overflow-hidden border-y border-white/[0.06] bg-graphite/45 py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_10%,rgba(43,191,174,0.09),transparent)]" />
      <div className="container-x relative">
        <SectionHeader
          index="âœ¦"
          label="Interlude â€” Motion Lab"
          id="lab-title"
          title={[{ text: "Engineering," }, { text: "made tangible.", className: accent }]}
          breakBefore={[1]}
          aside={
            <p data-reveal className="text-[1.02rem] leading-relaxed text-muted">
              Small interactive experiments â€” WebGL shaders, variable fonts, scroll-driven timelines and canvas physics.
              Each one runs only while itâ€™s on screen and pauses for reduced-motion preferences.
            </p>
          }
        />

        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-12 md:gap-5">
          <div ref={coreRef} className="md:col-span-7">
            <LabCard code="EXPâ€”01" title="Signal Core" tech="Three.js Â· GLSL" hint="Hover to bend Â· drag to spin" className="h-[420px] md:h-[540px]">
              {coreNear && <SignalCore active={coreIn} />}
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(43,191,174,0.12),transparent_55%)]" />
            </LabCard>
          </div>

          <div ref={typeRef} className="md:col-span-5">
            <LabCard code="EXPâ€”02" title="Kinetic Type" tech="Variable font Â· rAF" hint="Move across the letters" className="h-[300px] md:h-[540px]">
              <KineticType active={typeIn} />
            </LabCard>
          </div>

          <div className="md:col-span-12">
            <LabCard code="EXPâ€”03" title="Request Pipeline" tech="GSAP ScrollTrigger" hint="Scroll to drive the flow" className="h-[340px] md:h-[380px]">
              <ScrollPipeline />
            </LabCard>
          </div>

          <div ref={maskRef} className="md:col-span-5">
            <LabCard code="EXPâ€”04" title="Light Mask" tech="CSS masks" hint="Hover to reveal" className="h-[420px] md:h-[480px]">
              <MaskReveal active={maskIn} />
            </LabCard>
          </div>

          <div ref={fieldRef} className="md:col-span-7">
            <LabCard code="EXPâ€”05" title="Spring Field" tech="Canvas 2D Â· physics" hint="Sweep through the grid" className="h-[320px] md:h-[480px]">
              <DotField active={fieldIn} />
            </LabCard>
          </div>
        </div>
      </div>
    </section>
  );
}
