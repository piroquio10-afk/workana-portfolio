export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  /** Short line shown in the centre of the constellation. */
  caption: string;
  items: string[];
  /** Additional tools from the resume, shown as a secondary line. */
  extras?: string[];
}

/** Every item below comes from the "Competências técnicas" section of the resume. */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    caption: "Interfaces, state and data fetching",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Zustand", "TanStack Query", "jQuery"],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & APIs",
    caption: "Services, integrations and messaging",
    items: ["Node.js", "Express", "NestJS", "PHP", "ASP", "ASP.NET / C#", "REST APIs", "API Gateways", "Apache Kafka"],
  },
  {
    id: "data",
    index: "03",
    title: "Databases & Cache",
    caption: "Relational, document and in-memory stores",
    items: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "DynamoDB", "Redis", "NodeCache"],
  },
  {
    id: "cloud",
    index: "04",
    title: "Cloud & DevOps",
    caption: "Delivery, infrastructure and observability",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "AWS SQS",
      "AWS Amplify",
      "CloudFront",
      "Azure",
      "Docker",
      "CI/CD",
      "Azure DevOps",
      "Git",
      "GitHub",
      "GitLab",
      "Linux",
      "Cloudflare",
    ],
    extras: ["Gitflow", "Windows", "On-premises infrastructure", "SSL/TLS", "Sentry", "Pino", "PM2"],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.items);
