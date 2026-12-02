"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { site } from "@/content/site";
import { easeOutExpo } from "@/lib/gsap";

/** Embedded preview of the original resume.pdf, with download / open-in-tab fallbacks. */
export function ResumeModal() {
  const { resumeOpen, setResumeOpen, lockScroll, unlockScroll } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!resumeOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    lockScroll();
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      unlockScroll();
      previouslyFocused?.focus?.();
    };
  }, [resumeOpen, lockScroll, unlockScroll, setResumeOpen]);

  return (
    <AnimatePresence>
      {resumeOpen && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-end justify-center bg-ink/80 backdrop-blur-sm md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => setResumeOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-title"
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-graphite md:h-[88vh] md:rounded-2xl"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-6">
              <div>
                <p id="resume-title" className="font-display text-lg font-medium tracking-[-0.02em]">
                  Resume — {site.name}
                </p>
                <p className="eyebrow mt-1 text-muted">
                  PDF · {site.resume.language} · {site.resume.size}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={site.resume.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[0.68rem] font-medium uppercase tracking-[0.14em] transition-colors hover:border-teal"
                >
                  <ExternalLink className="size-3.5" aria-hidden /> Open
                </a>
                <a
                  href={site.resume.href}
                  download={site.resume.fileName}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-teal px-4 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-on-teal transition-colors hover:bg-white"
                >
                  <Download className="size-3.5" aria-hidden /> Download
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume preview"
                  className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-teal"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            </div>
            <div className="relative flex-1 bg-[#2a2d31]" data-lenis-prevent>
              <object data={`${site.resume.href}#view=FitH`} type="application/pdf" className="absolute inset-0 size-full">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="max-w-sm text-muted">
                    Your browser can’t display PDFs inline. Open it in a new tab or download the original file.
                  </p>
                  <a href={site.resume.href} download={site.resume.fileName} className="text-teal underline underline-offset-4">
                    Download resume (PDF)
                  </a>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
