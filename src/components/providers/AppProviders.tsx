"use client";

import Lenis from "lenis";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/utils";

type ScrollTarget = string | number | HTMLElement;

interface AppContextValue {
  /** True once the intro has started revealing the page (or was skipped). */
  introDone: boolean;
  setIntroDone: (value: boolean) => void;
  scrollTo: (target: ScrollTarget, options?: { immediate?: boolean }) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
  resumeOpen: boolean;
  setResumeOpen: (value: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Smooth scrolling (desktop wheel only — touch keeps native momentum).
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (locks.current > 0) lenis.stop();
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Recalculate scroll-trigger positions once fonts and images settle.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const scrollTo = useCallback((target: ScrollTarget, options: { immediate?: boolean } = {}) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { duration: options.immediate ? 0 : 1.6, immediate: options.immediate, force: true });
      return;
    }
    const behavior: ScrollBehavior = options.immediate || prefersReducedMotion() ? "auto" : "smooth";
    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior });
  }, []);

  const lockScroll = useCallback(() => {
    locks.current += 1;
    if (locks.current === 1) {
      lenisRef.current?.stop();
      document.documentElement.classList.add("scroll-locked");
    }
  }, []);

  const unlockScroll = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.classList.remove("scroll-locked");
    }
  }, []);

  const value = useMemo(
    () => ({ introDone, setIntroDone, scrollTo, lockScroll, unlockScroll, resumeOpen, setResumeOpen }),
    [introDone, scrollTo, lockScroll, unlockScroll, resumeOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProviders>");
  return ctx;
}
