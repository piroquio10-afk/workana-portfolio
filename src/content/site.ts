/**
 * Central site configuration.
 * Everything a visitor reads about Jonathan lives in /src/content — edit here, not in components.
 */

export type AvailabilityStatus = "available" | "selective" | "unavailable";

export interface SocialLink {
  label: string;
  href: string;
  /** Text shown next to the label, e.g. "@username". */
  handle?: string;
}

export const site = {
  name: "Jonathan Ferreira Dos Santos",
  nameLines: ["Jonathan Ferreira", "Dos Santos"] as const,
  initials: "JFS",
  role: "Senior Full-Stack Developer",
  statement:
    "I engineer scalable digital experiences, high-performance applications, and intelligent software solutions.",
  description:
    "From modern frontend architecture to robust backend systems, I transform complex requirements into reliable, elegant, and scalable products.",
  seoDescription:
    "Senior Full-Stack Developer with experience building web applications for banking, telecommunications and SaaS — React, Next.js, TypeScript, Node.js, PostgreSQL, SQL Server, Docker, CI/CD and AWS.",
  sectors: ["Banking", "Telecom", "SaaS"],
  careerStartYear: 2014,

  /**
   * Availability indicator shown in the hero, menu and contact section.
   * status: "available" (teal, pulsing) | "selective" (amber) | "unavailable" (grey)
   */
  availability: {
    status: "available" as AvailabilityStatus,
    label: "Open to new opportunities",
  },

  resume: {
    href: "/resume.pdf",
    fileName: "Jonathan-Ferreira-Dos-Santos-Resume.pdf",
    language: "Portuguese (PT-BR)",
    size: "57 KB",
  },

  portrait: {
    src: "/images/jonathan.png",
    width: 1254,
    height: 1254,
    alt: "Portrait of Jonathan Ferreira Dos Santos",
  },

  /**
   * Contact channels. Empty strings are hidden from the site.
   * Fill these in with real values before publishing.
   */
  contact: {
    email: "", // e.g. "hello@your-domain.com"
    github: "", // e.g. "https://github.com/your-username"
    linkedin: "", // e.g. "https://www.linkedin.com/in/your-profile"
    others: [] as SocialLink[],
  },
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export interface NavItem {
  id: string;
  label: string;
  index: string;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", index: "01" },
  { id: "expertise", label: "Expertise", index: "02" },
  { id: "experience", label: "Experience", index: "03" },
  { id: "projects", label: "Projects", index: "04" },
  { id: "about", label: "About", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
];

export interface HeroStat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

/** Figures taken verbatim from the resume. */
export const heroStats: HeroStat[] = [
  { value: 2014, label: "Shipping production software since" },
  { value: 200, suffix: "k+", label: "Monthly accesses across apps maintained at Telefónica Vivo" },
  { value: 60, suffix: "%", label: "Faster responses & fewer requests on the Vivo Aura API" },
  { value: 38.89, decimals: 2, suffix: "%", label: "Less CSS shipped on AMP pages" },
];

/** Returns the configured social links that actually have a value. */
export function getContactLinks(): SocialLink[] {
  const { email, github, linkedin, others } = site.contact;
  const links: SocialLink[] = [];
  if (email) links.push({ label: "Email", href: `mailto:${email}`, handle: email });
  if (github) links.push({ label: "GitHub", href: github, handle: github.replace(/^https?:\/\/(www\.)?/, "") });
  if (linkedin) links.push({ label: "LinkedIn", href: linkedin, handle: linkedin.replace(/^https?:\/\/(www\.)?/, "") });
  return [...links, ...others.filter((l) => l.href)];
}
