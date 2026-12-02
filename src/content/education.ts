export type QualificationStatus = "completed" | "in-progress" | "paused";

export interface Qualification {
  title: string;
  institution: string;
  period?: string;
  status: QualificationStatus;
  note?: string;
}

export const education: Qualification[] = [
  {
    title: "Postgraduate studies in Distributed Software Architecture",
    institution: "PUC Minas",
    period: "Started 2024",
    status: "paused",
    note: "Design, development and deployment of distributed systems.",
  },
  {
    title: "MBA in Software Engineering",
    institution: "FIAP",
    period: "2021 – 2022",
    status: "completed",
    note: "Software architecture and engineering patterns. Built Elevato Store, a platform for creating and managing online stores.",
  },
];

export const certifications: Qualification[] = [
  {
    title: "AWS Certified Developer – Associate",
    institution: "Amazon Web Services",
    status: "in-progress",
  },
  {
    title: "Artificial Intelligence Expert",
    institution: "Rocketseat Ignite",
    status: "in-progress",
  },
  {
    title: "ReactJS Expert",
    institution: "Rocketseat Ignite",
    period: "Apr 2023 – Jun 2024",
    status: "completed",
  },
  {
    title: "NodeJS Expert",
    institution: "Rocketseat Ignite",
    period: "Apr 2023 – Jun 2024",
    status: "completed",
  },
  {
    title: "NodeJS REST API — Yellow Belt",
    institution: "Learn Six Sigma",
    period: "Oct 2020 – Mar 2021",
    status: "completed",
  },
];

export const languages = ["Portuguese", "English", "Spanish"];

export const statusLabel: Record<QualificationStatus, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  paused: "Paused",
};
