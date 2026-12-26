import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import { TagList } from "../components/TagList";
import { projects, type Project } from "../data/projects";

const ProjectCard = ({ project }: { project: Project }) => {
  const { title, description, technologies, link } = project;

  return (
    <li
      className={`relative flex flex-col gap-4 rounded border-2 border-white p-5 ${
        link
          ? "transition duration-200 hover:border-mint hover:shadow-lg motion-safe:hover:-translate-y-1"
          : ""
      }`}
    >
      <h3 className="text-xl font-bold text-white sm:text-2xl">
        {link ? (
          // The ::after covers the card, so all of it is clickable.
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="outline-none after:absolute after:inset-0 after:rounded focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-mint"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="text-sm">{description}</p>
      <TagList tags={technologies} className="mt-auto pt-2 text-[0.8125rem]" />
      {link ? (
        <p className="flex items-center gap-2 text-sm text-white">
          <Icon name={link.icon} />
          {link.label}
        </p>
      ) : (
        <p className="text-sm text-balance">
          This is a private school project and cannot be shared
        </p>
      )}
    </li>
  );
};

export const MyProjectsSection = () => (
  <Section id="projects" title="MY PROJECTS">
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </ul>
  </Section>
);
