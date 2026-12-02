import type { IconType } from "react-icons";
import { DiMsqlServer } from "react-icons/di";
import { FaMicrosoft, FaWindows } from "react-icons/fa6";
import {
  SiApachekafka,
  SiCloudflare,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiGithub,
  SiGitlab,
  SiJquery,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPm2,
  SiPostgresql,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiSentry,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  TbApi,
  TbBolt,
  TbBucket,
  TbCloudUpload,
  TbDatabase,
  TbGitBranch,
  TbInfinity,
  TbLambda,
  TbLock,
  TbMessages,
  TbServer2,
  TbServerCog,
  TbStack2,
  TbTimeline,
  TbWorldWww,
} from "react-icons/tb";
import { VscAzure, VscAzureDevops } from "react-icons/vsc";

export interface SkillIcon {
  Icon: IconType;
  /** Brand colour, lightened where the official colour is too dark on the site's background. */
  color: string;
}

const AWS = "#ff9900";

/** Icon + colour for each skill name used in `skills.ts`. Unknown names fall back to a generic glyph. */
export const skillIcons: Record<string, SkillIcon> = {
  React: { Icon: SiReact, color: "#61dafb" },
  "Next.js": { Icon: SiNextdotjs, color: "#ffffff" },
  TypeScript: { Icon: SiTypescript, color: "#3d8bff" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38bdf8" },
  Redux: { Icon: SiRedux, color: "#a07ae6" },
  Zustand: { Icon: TbStack2, color: "#f5c04a" },
  "TanStack Query": { Icon: SiReactquery, color: "#ff4154" },
  jQuery: { Icon: SiJquery, color: "#3a9be0" },

  "Node.js": { Icon: SiNodedotjs, color: "#6cc24a" },
  Express: { Icon: SiExpress, color: "#ffffff" },
  NestJS: { Icon: SiNestjs, color: "#ea2845" },
  PHP: { Icon: SiPhp, color: "#959be0" },
  ASP: { Icon: FaMicrosoft, color: "#33b2f0" },
  "ASP.NET / C#": { Icon: SiDotnet, color: "#9b7bf5" },
  "REST APIs": { Icon: TbApi, color: "#5fe0d0" },
  "API Gateways": { Icon: TbServerCog, color: "#5fe0d0" },
  "Apache Kafka": { Icon: SiApachekafka, color: "#ffffff" },

  PostgreSQL: { Icon: SiPostgresql, color: "#6b93f0" },
  "SQL Server": { Icon: DiMsqlServer, color: "#e8524a" },
  MySQL: { Icon: SiMysql, color: "#5fa2d6" },
  MongoDB: { Icon: SiMongodb, color: "#4db33d" },
  DynamoDB: { Icon: TbDatabase, color: "#7d8cf5" },
  Redis: { Icon: SiRedis, color: "#ff4f45" },
  NodeCache: { Icon: TbBolt, color: "#f5c04a" },

  "AWS EC2": { Icon: TbServer2, color: AWS },
  "AWS S3": { Icon: TbBucket, color: AWS },
  "AWS Lambda": { Icon: TbLambda, color: AWS },
  "AWS SQS": { Icon: TbMessages, color: AWS },
  "AWS Amplify": { Icon: TbCloudUpload, color: AWS },
  CloudFront: { Icon: TbWorldWww, color: AWS },
  Azure: { Icon: VscAzure, color: "#2ea6f5" },
  Docker: { Icon: SiDocker, color: "#2496ed" },
  "CI/CD": { Icon: TbInfinity, color: "#5fe0d0" },
  "Azure DevOps": { Icon: VscAzureDevops, color: "#2ea6f5" },
  Git: { Icon: SiGit, color: "#f05032" },
  GitHub: { Icon: SiGithub, color: "#ffffff" },
  GitLab: { Icon: SiGitlab, color: "#fc6d26" },
  Linux: { Icon: SiLinux, color: "#fcc624" },
  Cloudflare: { Icon: SiCloudflare, color: "#f38020" },

  Gitflow: { Icon: TbGitBranch, color: "#f05032" },
  Windows: { Icon: FaWindows, color: "#33b2f0" },
  "On-premises infrastructure": { Icon: TbServer2, color: "#a1a9b0" },
  "SSL/TLS": { Icon: TbLock, color: "#6cc24a" },
  Sentry: { Icon: SiSentry, color: "#a78bfa" },
  Pino: { Icon: TbTimeline, color: "#8bd450" },
  PM2: { Icon: SiPm2, color: "#8f6bff" },
};

export function iconFor(name: string): SkillIcon {
  return skillIcons[name] ?? { Icon: TbStack2, color: "#5fe0d0" };
}
