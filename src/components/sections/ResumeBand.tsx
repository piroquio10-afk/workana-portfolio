"use client";

import { Download, FileText } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Button, ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export function ResumeBand() {
  const { setResumeOpen } = useApp();
  return (
    <section id="resume" aria-labelledby="resume-band-title" className="relative overflow-hidden border-y border-white/[0.06] bg-graphite/55">
      <div aria-hidden className="shimmer-line absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="container-x relative grid items-center gap-10 py-16 md:grid-cols-12 md:py-20">
        <div data-reveal className="flex items-center gap-6 md:col-span-7">
          <div aria-hidden className="relative hidden h-28 w-[5.5rem] shrink-0 rotate-[-4deg] rounded-[4px] border border-white/15 bg-graphite-3 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] sm:block">
            <div className="h-2 w-3/4 rounded-full bg-white/25" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-teal/60" />
            <div className="mt-3 space-y-1">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="h-1 rounded-full bg-white/10" style={{ width: `${60 + ((i * 37) % 40)}%` }} />
              ))}
            </div>
            <FileText className="absolute -bottom-3 -right-3 size-7 rounded-full bg-teal p-1.5 text-on-teal" />
          </div>
          <div>
            <h2 id="resume-band-title" className="font-display text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-[1.02] tracking-[-0.04em]">
              The full record, <span className="font-serif italic text-teal-bright">in one PDF.</span>
            </h2>
            <p className="mt-3 text-sm text-muted">
              Original resume Â· {site.resume.language} Â· PDF, {site.resume.size}
            </p>
          </div>
        </div>
        <div data-reveal className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
          <ButtonLink href={site.resume.href} download={site.resume.fileName} icon={<Download aria-hidden />}>
            Download resume
          </ButtonLink>
          <Button variant="ghost" onClick={() => setResumeOpen(true)} icon={<FileText aria-hidden />} aria-haspopup="dialog">
            Preview
          </Button>
        </div>
      </div>
    </section>
  );
}
