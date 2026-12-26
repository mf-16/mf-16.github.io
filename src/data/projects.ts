import type { IconName } from "../components/Icon";

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  /** Left out for private projects. */
  link?: { href: string; label: string; icon: IconName };
};

export const projects: Project[] = [
  {
    title: "HOUSE SCOUT",
    description:
      "A Discord bot designed for real estate scouting, enabling users to set custom filters and receive notifications about new properties matching their criteria.",
    technologies: [
      "C#",
      ".NET Core",
      "Discord.Net",
      "EF",
      "docker",
      "PostgreSQL",
      "RabbitMQ",
    ],
    link: {
      href: "https://github.com/xforman2/HouseScout",
      label: "GitHub",
      icon: "github",
    },
  },
  {
    title: "MY BACHELOR THESIS",
    description:
      "Evaluation of compatibility between two libraries implementing PROV-DM (ProvToolbox, Prov Python). It was presented at Extended Semantic Web Conference 2024.",
    technologies: ["Python", "Java", "C#", "ASP.NET", "Maven", "docker"],
    link: {
      href: "https://is.muni.cz/th/hi60s/?lang=en",
      label: "Thesis",
      icon: "article",
    },
  },
  {
    title: "MY PORTFOLIO",
    description:
      "A personal portfolio website showcasing my background, projects, and technical skills, offering a well-rounded view of my professional experience and expertise.",
    technologies: [
      "React",
      "Typescript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "npm",
      "Vite",
    ],
    link: {
      href: "https://github.com/mf-16/mf-16.github.io",
      label: "GitHub",
      icon: "github",
    },
  },
  {
    title: "LEAGUE MAKER",
    description:
      "A console application for managing football leagues, allowing users to create leagues, schedule and track matches, record results, generate statistics, and much more.",
    technologies: ["C#", ".NET Core", "EF", "MSSQL"],
    link: {
      href: "https://gitlab.fi.muni.cz/xforman3/pv178_project",
      label: "GitLab",
      icon: "gitlab",
    },
  },
  {
    title: "PROTO REPOSITORY",
    description:
      "Repository similar to npmjs.org where .proto files are published.",
    technologies: [
      "React",
      "Typescript",
      "HTML",
      "CSS",
      "Prisma",
      "Express.js",
      "Node.js",
      "nginx",
      "npm",
      "Vite",
      "JWT",
      "docker",
    ],
  },
  {
    title: "SHARE CAR RIDE",
    description:
      "A desktop application designed to track personal rides. It helps monitor fuel expenses, track the number of passengers, and calculate the distance traveled, providing insights into travel habits and costs.",
    technologies: ["Java", "Swing", "Maven", "H2"],
  },
];
