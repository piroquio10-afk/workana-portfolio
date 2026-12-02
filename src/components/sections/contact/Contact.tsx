"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { Availability } from "@/components/ui/Availability";
import { SectionLabel } from "@/components/ui/SectionHeader";
import { SplitText } from "@/components/ui/SplitText";
import { getContactLinks, site } from "@/content/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const links = getContactLinks();

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden pb-20 pt-28 md:pb-28 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift-a absolute -bottom-1/3 left-1/2 size-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(43,191,174,0.14)_0%,rgba(43,191,174,0.03)_35%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:clamp(56px,8vw,120px)_100%] [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_70%,transparent)]" />
      </div>

      <div className="container-x">
        <SectionLabel index="06" label="Contact" />
        <h2 id="contact-title" className="mt-8 font-display font-medium leading-[0.92] tracking-[-0.05em]">
          <SplitText
            text="Have an idea?"
            className="block font-serif text-[clamp(2.2rem,5vw,4.5rem)] font-normal italic tracking-[-0.02em]"
            innerClassName="text-teal-metal"
          />
          <SplitText
            text="Let’s build something exceptional."
            className="mt-2 block text-[clamp(2.8rem,8.4vw,9rem)]"
            innerClassName="text-metal"
          />
        </h2>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-6">
          <div className="flex flex-col gap-10 lg:col-span-4">
            <p data-reveal className="max-w-sm text-[1.05rem] leading-relaxed text-muted">
              Tell me about the product, the team or the problem you’re solving. Recruiters and companies are equally welcome.
            </p>
            <div data-reveal>
              <Availability />
            </div>

            <ul data-reveal className="border-t border-white/[0.08]">
              {links.map((l) => (
                <li key={l.label} className="border-b border-white/[0.08]">
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={l.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    data-cursor="link"
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="eyebrow block text-subtle">{l.label}</span>
                      <span className="mt-1 block text-fg transition-colors group-hover:text-teal-bright">{l.handle ?? l.href}</span>
                    </span>
                    <ArrowUpRight className="size-4 text-muted transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" aria-hidden />
                  </a>
                </li>
              ))}
              <li className="border-b border-white/[0.08]">
                <a href={site.resume.href} download={site.resume.fileName} data-cursor="link" className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="eyebrow block text-subtle">Resume</span>
                    <span className="mt-1 block text-fg transition-colors group-hover:text-teal-bright">Download PDF</span>
                  </span>
                  <Download className="size-4 text-muted transition-all duration-500 group-hover:translate-y-0.5 group-hover:text-teal" aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <div data-reveal className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
