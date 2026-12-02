"use client";

import { ArrowUp } from "lucide-react";
import { useApp } from "@/components/providers/AppProviders";
import { Magnetic } from "@/components/ui/Magnetic";
import { navItems, site } from "@/content/site";

export function Footer() {
  const { scrollTo } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] pt-16">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(n.id === "home" ? 0 : `#${n.id}`);
                    }}
                    data-cursor="link"
                    className="group inline-flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-fg"
                  >
                    <span className="font-mono text-[0.6rem] text-subtle group-hover:text-teal">{n.index}</span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Magnetic strength={0.4}>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              data-cursor="button"
              aria-label="Back to top"
              className="group grid size-16 place-items-center rounded-full border border-white/15 transition-colors duration-500 hover:border-teal hover:bg-teal hover:text-on-teal"
            >
              <ArrowUp className="size-5 transition-transform duration-500 group-hover:-translate-y-1" aria-hidden />
            </button>
          </Magnetic>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none whitespace-nowrap font-display text-[19vw] font-semibold leading-[0.78] tracking-[-0.07em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] md:mt-20"
        >
          Jonathan F.
        </p>

        <div className="flex flex-col gap-3 border-t border-white/[0.08] py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p className="font-mono uppercase tracking-[0.16em]">Next.js · GSAP · Framer Motion · Three.js</p>
        </div>
      </div>
    </footer>
  );
}
