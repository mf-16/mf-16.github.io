import { Section } from "../components/Section";
import { TagList } from "../components/TagList";

const skills = [
  {
    category: "PROGRAMMING LANGUAGES",
    items: ["C#", "Java", "JavaScript(Typescript)", "Python", "C", "Haskell"],
  },
  {
    category: "FRONT END",
    items: [
      "HTML",
      "CSS",
      "React",
      "ASP.NET (Razor Pages)",
      "Swing",
      "WinForms",
    ],
  },
  {
    category: "BACK END",
    items: [
      "ASP.NET Core",
      ".NET Core",
      "Express.js",
      "Node.js",
      "REST API",
      "GraphQL",
    ],
  },
  {
    category: "DATABASE MANAGEMENT",
    items: [
      "PostgreSQL",
      "Microsoft SQL Server",
      "H2",
      "Entity Framework",
      "Prisma",
    ],
  },
  {
    category: "OTHERS",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "GitLab CI",
      "Docker",
      "Azure Devops",
      "Nginx",
    ],
  },
];

export const MySkillsSection = () => (
  <Section id="skills" title="MY SKILLS">
    <div className="mx-auto max-w-5xl">
      {skills.map(({ category, items }) => (
        <div
          key={category}
          className="grid gap-x-8 gap-y-3 border-t border-white/20 py-5 last:border-b md:grid-cols-[17rem_1fr] md:items-center"
        >
          <h3 className="text-xl font-bold text-white">{category}</h3>
          <TagList tags={items} className="text-[0.9375rem]" />
        </div>
      ))}
    </div>
  </Section>
);
