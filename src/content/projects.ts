/**
 * Selected work.
 *
 * HOW TO ADD A PROJECT
 * 1. Drop a screenshot into /public/images/projects/ (e.g. my-project.jpg, ideally 1600px wide).
 * 2. Append an object to `projects` below. Only `slug`, `title`, `category`, `period`, `summary`
 *    and `visual` are required. Optional fields are hidden when empty.
 * 3. Set `image` to use the screenshot instead of the generated illustrative visual.
 * 4. Add `links.live` / `links.github` only when the URLs are real and public.
 *
 * The entries below are derived strictly from the resume — no invented clients, URLs or results.
 */

export type ProjectVisual = "grid" | "bars" | "nodes" | "store" | "ledger";
export type ProjectSpan = "wide" | "narrow" | "full";

export interface Project {
  slug: string;
  title: string;
  category: string;
  /** Company or programme the work was done for/at. */
  context?: string;
  period: string;
  summary: string;
  description?: string[];
  highlights?: string[];
  metric?: { value: string; label: string };
  stack?: string[];
  links?: { live?: string; github?: string };
  image?: { src: string; alt: string; width: number; height: number };
  /** Generated artwork used when no screenshot has been supplied. */
  visual: ProjectVisual;
  span: ProjectSpan;
}

export const projects: Project[] = [
  {
    slug: "amp-css-optimization",
    title: "AMP CSS Optimization",
    category: "Frontend Performance",
    context: "Banco Bradesco / Afya via Avanade",
    period: "2024 – Present",
    summary: "Reduced CSS usage on AMP pages by 38.89% with Tailwind CSS, PostCSS and PurgeCSS.",
    description: [
      "Part of my work as a Senior Full-Stack Software Engineer, where I develop applications with Next.js, review code and contribute to implementation decisions.",
      "On AMP pages, I reduced the amount of CSS by 38.89% by restructuring the styling pipeline around Tailwind CSS, PostCSS and PurgeCSS.",
    ],
    metric: { value: "38.89%", label: "less CSS on AMP pages" },
    stack: ["Tailwind CSS", "PostCSS", "PurgeCSS"],
    visual: "grid",
    span: "wide",
  },
  {
    slug: "vivo-aura-api",
    title: "Vivo Aura API Performance",
    category: "Backend · API Performance",
    context: "Telefónica Vivo",
    period: "2018 – 2024",
    summary: "Reduced API response time and request volume by 60% for Vivo Aura.",
    description: [
      "During six years at Telefónica Vivo I maintained five or more applications serving over 200,000 monthly accesses.",
      "For the Vivo Aura API, I reduced both response time and request volume by 60%.",
    ],
    highlights: [
      "Reduced on-premises infrastructure operating costs by 50% through server and application migrations.",
    ],
    metric: { value: "60%", label: "faster responses & fewer requests" },
    visual: "bars",
    span: "narrow",
  },
  {
    slug: "webhook-workflow-api",
    title: "Webhook Workflow API",
    category: "Backend · Integrations",
    context: "Ligue Lead — Contract",
    period: "Mar – Jul 2023",
    summary: "A REST API in Node.js and TypeScript for a webhook workflow that helped cut service costs by more than 20%.",
    description: [
      "I developed a REST API with Node.js and TypeScript to handle a webhook workflow, contributing to a reduction of more than 20% in service costs.",
      "I also wrote technical documentation so new developers could integrate quickly and the project could be maintained over time.",
    ],
    metric: { value: "20%+", label: "lower service costs" },
    stack: ["Node.js", "TypeScript", "REST APIs"],
    visual: "nodes",
    span: "narrow",
  },
  {
    slug: "elevato-store",
    title: "Elevato Store",
    category: "SaaS · E-commerce",
    context: "MBA in Software Engineering — FIAP",
    period: "2021 – 2022",
    summary: "A platform for creating and managing online stores, developed during my MBA in Software Engineering.",
    description: [
      "Developed as part of the MBA in Software Engineering at FIAP, where I studied software architecture and engineering patterns.",
      "Elevato Store is a platform for creating and managing online stores.",
    ],
    visual: "store",
    span: "wide",
  },
  {
    slug: "credit-card-reporting",
    title: "Credit Card Executive Reporting",
    category: "Enterprise Reporting",
    context: "Banco Bradesco",
    period: "2014 – 2016",
    summary: "Four or more executive reporting projects for credit card operations, built with ASP, JavaScript and SQL Server.",
    description: [
      "Delivered four or more executive reporting projects for Banco Bradesco's credit card operations.",
      "Also managed system access for more than 3,000 users.",
    ],
    metric: { value: "4+", label: "executive reporting projects" },
    stack: ["ASP", "JavaScript", "SQL Server"],
    visual: "ledger",
    span: "full",
  },
];
