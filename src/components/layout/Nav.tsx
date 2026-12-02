"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Download, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useApp } from "@/components/providers/AppProviders";
import { Availability } from "@/components/ui/Availability";
import { Magnetic } from "@/components/ui/Magnetic";
import { navItems, site } from "@/content/site";
import { easeOutExpo } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export function Nav() {
  const { scrollTo, lockScroll, unlockScroll, introDone } = useApp();
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const isScrolled = y > 40;
    if (isScrolled !== scrolled) setScrolled(isScrolled);
    const shouldHide = y > 240 && y > prev + 4;
    const shouldShow = y < prev - 4 || y <= 240;
    if (shouldHide && !hidden) setHidden(true);
    else if (shouldShow && hidden) setHidden(false);
  });

  // Active section tracking.
  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, Escape to close, focus management.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 350);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
      unlockScroll();
      toggleRef.current?.focus();
    };
  }, [open, lockScroll, unlockScroll]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);
    window.setTimeout(() => scrollTo(id === "home" ? 0 : `#${id}`), wasOpen ? 380 : 0);
    history.replaceState(null, "", id === "home" ? " " : `#${id}`);
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? -120 : 0, opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.7, ease: easeOutExpo }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "relative mx-auto mt-3 flex h-14 w-[min(1480px,calc(100%-1.25rem))] items-center justify-between rounded-full border px-2 pl-4 transition-[background-color,border-color,backdrop-filter] duration-500 md:mt-4 md:w-[min(1480px,calc(100%-2.5rem))]",
            scrolled || open
              ? "border-white/[0.08] bg-ink/70 backdrop-blur-md"
              : "border-transparent bg-transparent",
          )}
        >
          <a
            href="#home"
            onClick={(e) => go(e, "home")}
            data-cursor="link"
            className="group flex items-center gap-3"
            aria-label={`${site.name} — back to top`}
          >
            <span className="grid size-9 place-items-center rounded-full border border-white/15 font-display text-[0.7rem] font-semibold tracking-[-0.02em] transition-colors duration-500 group-hover:border-teal group-hover:text-teal">
              {site.initials}
            </span>
            <span className="hidden text-[0.8rem] font-medium tracking-[-0.01em] text-fg/90 sm:block">
              Jonathan F. Dos Santos
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    data-cursor="nav"
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group relative flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-[0.8rem] transition-colors duration-300",
                      isActive ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    <span className={cn("font-mono text-[0.6rem] transition-colors", isActive ? "text-teal" : "text-subtle group-hover:text-teal")}>
                      {item.index}
                    </span>
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-white/30 transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden
                        className="absolute inset-x-3.5 bottom-1 h-px bg-teal shadow-[0_0_10px_rgba(43,191,174,0.9)]"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.25}>
              <a
                href={site.resume.href}
                download={site.resume.fileName}
                data-cursor="button"
                className="group hidden h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 hover:border-teal hover:bg-teal hover:text-on-teal sm:inline-flex"
              >
                <Download className="size-3.5 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden />
                Resume
              </a>
            </Magnetic>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              data-cursor="button"
              className="relative grid size-10 place-items-center rounded-full border border-white/15 lg:hidden"
            >
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-[var(--ease-out)]",
                  open ? "rotate-45" : "-translate-y-[3px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-4 bg-fg transition-transform duration-500 ease-[var(--ease-out)]",
                  open ? "-rotate-45" : "translate-y-[3px]",
                )}
              />
            </button>
          </div>

          <motion.span
            aria-hidden
            style={{ scaleX: progress }}
            className={cn(
              "pointer-events-none absolute inset-x-6 -bottom-px h-px origin-left bg-gradient-to-r from-teal/0 via-teal to-teal/0 transition-opacity duration-500",
              scrolled ? "opacity-100" : "opacity-0",
            )}
          />
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink/95 px-[var(--gutter)] pb-8 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.75, ease: easeOutExpo }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-1/3 top-1/4 size-[80vw] rounded-full bg-[radial-gradient(circle,rgba(43,191,174,0.16),transparent_60%)]" />
            <nav aria-label="Mobile" className="relative flex-1">
              <ul className="flex flex-col">
                {navItems.map((item, i) => (
                  <li key={item.id} className="overflow-hidden border-b border-white/[0.07]">
                    <motion.a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`#${item.id}`}
                      onClick={(e) => go(e, item.id)}
                      aria-current={active === item.id ? "true" : undefined}
                      className="flex items-baseline gap-4 py-4"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.12 + i * 0.05 }}
                    >
                      <span className="font-mono text-xs text-teal">{item.index}</span>
                      <span
                        className={cn(
                          "font-display text-[clamp(2.1rem,9vw,3.5rem)] font-medium leading-none tracking-[-0.04em]",
                          active === item.id ? "text-fg" : "text-fg/70",
                        )}
                      >
                        {item.label}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="relative mt-8 flex flex-col gap-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: easeOutExpo }}
            >
              <Availability className="self-start" />
              <a
                href={site.resume.href}
                download={site.resume.fileName}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal text-[0.74rem] font-medium uppercase tracking-[0.14em] text-on-teal"
              >
                <Download className="size-4" aria-hidden /> Download resume
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="eyebrow inline-flex items-center gap-2 self-center text-muted"
              >
                <X className="size-3.5" aria-hidden /> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
