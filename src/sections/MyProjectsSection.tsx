import { useState } from "react";

import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import { TagList } from "../components/TagList";
import { projects, type Project } from "../data/projects";

const ProjectCard = ({ project }: { project: Project }) => {
  const { title, description, technologies, highlight, note, link } = project;
  const [rattling, setRattling] = useState(false);
  // The mouse triggers it on hover, a finger on tap.
  const rattle = link ? undefined : () => setRattling(true);

  return (
    <li
      onMouseEnter={rattle}
      onClick={rattle}
      className={`relative flex w-full flex-col gap-4 rounded border-2 border-white p-5 md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] ${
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
      {highlight && (
        <p className="text-sm font-bold text-balance text-mint">{highlight}</p>
      )}
      {link ? (
        <p className="flex items-center gap-2 text-sm text-white">
          <Icon name={link.icon} />
          {link.label}
        </p>
      ) : (
        <p className="flex items-center gap-2 text-sm">
          <span
            className={rattling ? "motion-safe:animate-rattle" : ""}
            onAnimationEnd={() => setRattling(false)}
          >
            <Icon name="lock" />
          </span>
          <span className="text-balance">{note}</span>
        </p>
      )}
    </li>
  );
};

export const MyProjectsSection = () => (
  <Section id="projects" title="PROJECTS">
    {/* Flex instead of grid, so a last row that is not full is centered. */}
    <ul className="flex flex-wrap justify-center gap-6">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </ul>
  </Section>
);
