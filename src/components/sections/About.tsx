"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { accent, SectionHeader, SectionLabel } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { certifications, education, languages, statusLabel, type Qualification } from "@/content/education";
import { site } from "@/content/site";
import { gsap } from "@/lib/gsap";
import { cn, prefersReducedMotion } from "@/lib/utils";

const principles = [
  {
    title: "Measure, then optimise",
    body: "Response times, request volume, CSS weight, infrastructure cost — improvements should show up in a number.",
  },
  {
    title: "Own the whole path",
    body: "From the component to the query to the server it runs on. Problems rarely respect layer boundaries.",
  },
  {
    title: "Leave it maintainable",
    body: "Code reviews, clear decisions and documentation so the next developer can move fast too.",
  },
];

const interests = [
  "Distributed software architecture",
  "Artificial intelligence",
  "Cloud-native development on AWS",
  "Web performance",
];

export function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-mask",
        { clipPath: "inset(18% 12% 18% 12% round 8px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 8px)",
          ease: "none",
          scrollTrigger: { trigger: ".about-portrait", start: "top 90%", end: "center 55%", scrub: 0.6 },
        },
      );
      gsap.fromTo(
        ".about-img",
        { yPercent: -8, scale: 1.18 },
        {
          yPercent: 8,
          scale: 1.08,
          ease: "none",
          scrollTrigger: { trigger: ".about-portrait", start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={rootRef} aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="05"
          label="About"
          id="about-title"
          title={[{ text: "Full-stack," }, { text: "end to end.", className: accent }]}
          breakBefore={[1]}
        />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-6">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <figure className="about-portrait sticky top-28">
              <div className="about-mask relative aspect-[4/5] overflow-hidden rounded-[8px] bg-graphite-2">
                <Image
                  src={site.portrait.src}
                  alt={site.portrait.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="about-img object-cover object-[50%_30%] [filter:saturate(0.85)_contrast(1.04)]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(200deg,transparent_45%,rgba(5,6,7,0.75))]" />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(80deg,rgba(43,191,174,0.18),transparent_40%)] mix-blend-soft-light" />
              </div>
              <figcaption className="mt-4 flex items-center justify-between">
                <span className="eyebrow text-muted">{site.name}</span>
                <span className="eyebrow text-teal">Fig. 02</span>
              </figcaption>
            </figure>
          </div>

          {/* Bio */}
          <div className="lg:col-span-6 lg:col-start-7">
            <SplitText
              as="p"
              text="I work across the whole stack — interfaces, APIs, data and the infrastructure that keeps them running."
              className="font-display text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.03em]"
              innerClassName="text-metal"
            />
            <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-muted">
              <p data-reveal>
                I’m a full-stack developer with experience building web applications for the banking, telecommunications and
                SaaS sectors — from Banco Bradesco and Telefónica Vivo to an e-commerce SaaS platform I helped develop and
                commercialise.
              </p>
              <p data-reveal>
                I build interfaces with <span className="text-fg">React and Next.js</span>, and REST APIs with{" "}
                <span className="text-fg">TypeScript, Node.js, PostgreSQL and SQL Server</span>. I deploy and monitor applications
                with <span className="text-fg">Docker, CI/CD and AWS</span> — so the same person who designs the feature can
                follow it into production.
              </p>
            </div>

            {/* Principles */}
            <div className="mt-16">
              <SectionLabel index="—" label="Engineering philosophy" />
              <ol className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {principles.map((p, i) => (
                  <li key={p.title} data-reveal className="group grid gap-2 py-6 md:grid-cols-[3rem_1fr] md:gap-6">
                    <span className="font-mono text-xs text-teal">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-display text-xl font-medium tracking-[-0.02em] transition-colors duration-300 group-hover:text-teal-bright">
                        {p.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Interests + languages */}
            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <div data-reveal>
                <SectionLabel index="—" label="Currently exploring" />
                <ul className="mt-5 space-y-2.5">
                  {interests.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-fg/90">
                      <span aria-hidden className="size-1.5 rotate-45 bg-teal" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal>
                <SectionLabel index="—" label="Languages" />
                <ul className="mt-5 flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <li key={l} className="rounded-full border border-white/12 px-4 py-2 text-sm text-fg/90">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Education & certifications */}
        <div id="education" className="mt-28 border-t border-white/[0.08] pt-16 md:mt-40 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-3">
              <SectionLabel index="05.1" label="Education & certifications" />
            </div>
            <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:col-span-9">
              <QualificationList title="Education" items={education} />
              <QualificationList title="Certifications & courses" items={certifications} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QualificationList({ title, items }: { title: string; items: Qualification[] }) {
  return (
    <div>
      <h3 data-reveal className="font-display text-2xl font-medium tracking-[-0.03em]">
        {title}
      </h3>
      <ul className="mt-6 border-t border-white/[0.08]">
        {items.map((q) => (
          <li key={q.title} data-reveal className="group border-b border-white/[0.08] py-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-medium leading-snug text-fg transition-colors duration-300 group-hover:text-teal-bright">{q.title}</p>
                <p className="mt-1 text-sm text-muted">
                  {q.institution}
                  {q.period && <span className="text-subtle"> · {q.period}</span>}
                </p>
                {q.note && <p className="mt-2 max-w-md text-[0.85rem] leading-relaxed text-subtle">{q.note}</p>}
              </div>
              <StatusBadge status={q.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StatusBadge({ status }: { status: Qualification["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em]",
        status === "completed" && "border-teal/40 text-teal-bright",
        status === "in-progress" && "border-amber-300/40 text-amber-200",
        status === "paused" && "border-white/15 text-muted",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          status === "completed" && "bg-teal",
          status === "in-progress" && "animate-pulse bg-amber-300",
          status === "paused" && "bg-white/40",
        )}
      />
      {statusLabel[status]}
    </span>
  );
}
