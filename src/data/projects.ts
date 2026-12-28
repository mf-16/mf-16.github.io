import type { IconName } from "../components/Icon";

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  /** Something to be proud of, shown at the bottom of the card. */
  highlight?: string;
  /** Shown instead of the link when the code is private. */
  note?: string;
  link?: { href: string; label: string; icon: IconName };
};

export const projects: Project[] = [
  {
    title: "BBMRI DATA CATALOGUE",
    description:
      "A set of .NET services that collect data from biobank systems, combine it for each patient and upload it to the BBMRI.cz data catalogue for researchers.",
    technologies: [
      "C#",
      "ASP.NET Core",
      "EF",
      "PostgreSQL",
      "GraphQL",
      "Quartz",
      "xUnit",
      "docker",
    ],
    link: {
      href: "https://github.com/BBMRI-cz/data-catalogue-upload",
      label: "GitHub",
      icon: "github",
    },
  },
  {
    title: "MY BACHELOR THESIS",
    description:
      "Evaluation of compatibility between two libraries implementing PROV-DM (ProvToolbox, Prov Python).",
    technologies: ["Python", "Java", "C#", "ASP.NET", "Maven", "docker"],
    highlight:
      "Won the Dean's Award, presented at Extended Semantic Web Conference 2024",
    link: {
      href: "https://is.muni.cz/th/hi60s/?lang=en",
      label: "Thesis",
      icon: "article",
    },
  },
  {
    title: "BOOKHUB",
    description:
      "An online bookshop where customers can browse, buy and rate books and keep a wishlist, while admins manage books, users and prices.",
    technologies: [
      "C#",
      "ASP.NET Core",
      "EF",
      "PostgreSQL",
      "Azure",
      "xUnit",
      "docker",
    ],
    link: {
      href: "https://github.com/mf-16/pa200-project",
      label: "GitHub",
      icon: "github",
    },
  },
  {
    title: "ATLANTIC COMMAND",
    description:
      "A 2D ship game where you collect resources, build your own ship tile by tile and fight enemy ships with cannons, rockets and torpedoes.",
    technologies: ["C#", ".NET", "Godot"],
    link: {
      href: "https://github.com/xforman2/atlantic-command",
      label: "GitHub",
      icon: "github",
    },
  },
  {
    title: "FIGIT",
    description:
      "A lightweight version control system inspired by Git, with a command-line tool and a server for cloning, pushing and pulling.",
    technologies: ["Rust", "Actix Web", "clap", "sled"],
    note: "This is a private school project and cannot be shared",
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
    title: "GRASSROOTS",
    description:
      "An online football game where you start as a nobody at a small club and climb your way to the top.",
    technologies: ["Game design", "Claude Code"],
    note: "Early in development, the code is not public yet",
  },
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
    title: "MY MASTER'S THESIS",
    description:
      "A Java tool I am building that turns data from a hospital's sequencing pipeline into standardized provenance records, so researchers can trace where samples and data come from.",
    technologies: [
      "Java",
      "PostgreSQL",
      "Maven",
      "JUnit",
      "PROV",
      "ISO 23494",
      "docker",
    ],
    note: "The code is private for now, but it will be public later",
  },
];
