export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  /** Human-readable period, preserved exactly from the resume. */
  period: string;
  /** Short years label used by the sticky timeline display. */
  years: { from: string; to: string };
  engagement?: string;
  highlight: { value: string; label: string };
  achievements: string[];
  stack?: string[];
}

/** Ordered as in the resume (most recent end date first). */
export const experience: ExperienceEntry[] = [
  {
    id: "avanade",
    company: "Banco Bradesco / Afya via Avanade",
    role: "Senior Full-Stack Software Engineer",
    period: "May 2024 – Present",
    years: { from: "2024", to: "Now" },
    highlight: { value: "38.89%", label: "less CSS on AMP pages" },
    achievements: [
      "Developed applications using Next.js.",
      "Participated in code reviews and implementation decisions.",
      "Reduced AMP CSS usage by 38.89% using Tailwind CSS, PostCSS, and PurgeCSS.",
    ],
    stack: ["Next.js", "Tailwind CSS", "PostCSS", "PurgeCSS"],
  },
  {
    id: "vivo",
    company: "Telefónica Vivo",
    role: "Senior Software Engineer",
    period: "May 2018 – April 2024",
    years: { from: "2018", to: "2024" },
    highlight: { value: "60%", label: "faster responses & fewer requests — Vivo Aura API" },
    achievements: [
      "Maintained five or more applications serving over 200,000 monthly accesses.",
      "Reduced API response time and request volume by 60% for Vivo Aura.",
      "Reduced on-premises infrastructure operating costs by 50% through server and application migrations.",
    ],
  },
  {
    id: "ligue-lead",
    company: "Ligue Lead",
    role: "Senior Backend Developer",
    engagement: "Contract",
    period: "March 2023 – July 2023",
    years: { from: "2023", to: "2023" },
    highlight: { value: "20%+", label: "reduction in service costs" },
    achievements: [
      "Developed a REST API using Node.js and TypeScript for a webhook workflow.",
      "Helped reduce service costs by more than 20%.",
      "Prepared technical documentation for developer integration and maintenance.",
    ],
    stack: ["Node.js", "TypeScript", "REST APIs"],
  },
  {
    id: "elevato",
    company: "Elevato Tech",
    role: "Full-Stack Software Engineer",
    engagement: "Independent Contract",
    period: "September 2016 – September 2018",
    years: { from: "2016", to: "2018" },
    highlight: { value: "4", label: "partnerships established for an e-commerce SaaS" },
    achievements: [
      "Developed a website and management system for an Italian startup.",
      "Contributed to developing and commercializing an e-commerce SaaS platform.",
      "Established four partnerships and served at least seven clients.",
    ],
  },
  {
    id: "bradesco",
    company: "Banco Bradesco",
    role: "Software Developer",
    period: "August 2014 – January 2016",
    years: { from: "2014", to: "2016" },
    highlight: { value: "3,000+", label: "users' system access managed" },
    achievements: [
      "Delivered four or more executive reporting projects for credit card operations.",
      "Used ASP, JavaScript, and SQL Server.",
      "Managed system access for more than 3,000 users.",
    ],
    stack: ["ASP", "JavaScript", "SQL Server"],
  },
];
