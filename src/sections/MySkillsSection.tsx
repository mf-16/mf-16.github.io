import { Section } from "../components/Section";
import { TagList } from "../components/TagList";

const skills = [
  {
    category: "LANGUAGES",
    items: [
      "C#",
      "Java",
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "Rust",
      "C",
      "Haskell",
    ],
  },
  {
    category: "BACK END",
    items: [
      ".NET",
      "ASP.NET Core",
      "EF",
      "Spring Boot",
      "Maven",
      "Flask",
      "REST API",
      "GraphQL",
      "RabbitMQ",
    ],
  },
  {
    category: "DATABASES",
    items: ["PostgreSQL", "Microsoft SQL Server", "SQLite", "MongoDB", "Redis"],
  },
  {
    category: "FRONT END",
    items: ["React", "Tailwind CSS", "Vite", "HTML", "CSS", "Razor", "HTMX"],
  },
  {
    category: "TESTING",
    items: [
      "xUnit",
      "NUnit",
      "NSubstitute",
      "JUnit",
      "Mockito",
      "pytest",
      "Testcontainers",
    ],
  },
  {
    category: "DEVOPS & CLOUD",
    items: [
      "Git",
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Azure",
      "AWS",
      "Nginx",
      "Linux",
      "Kubernetes",
      "Rancher",
    ],
  },
  {
    category: "AI",
    items: [
      "Claude Code",
      "Agent skills",
      "Context engineering",
      "Agentic workflows",
      "MCP",
    ],
  },
];

export const MySkillsSection = () => (
  <Section id="skills" title="SKILLS">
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
