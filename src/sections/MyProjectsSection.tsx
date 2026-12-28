import { Icon, type IconName } from "../components/Icon";
import { Section } from "../components/Section";
import { TagList } from "../components/TagList";
import { projects, type Project } from "../data/projects";

const door =
  // Half a pixel wider, so no gap shows where they meet.
  "absolute inset-y-0 w-[calc(50%+0.5px)] bg-moss-dark transition-transform duration-300 ease-in-out doors-closed:translate-x-0 motion-reduce:transition-none";

/** Fades in once the doors have closed. */
const onDoors =
  "transition-opacity duration-100 doors-closed:opacity-100 doors-closed:delay-200 doors-closed:duration-200";

type DoorsProps = { icon: IconName; text?: string };

/** Two doors that close over the card. They only repeat its last line. */
const Doors = ({ icon, text }: DoorsProps) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden"
  >
    <div className={`${door} left-0 -translate-x-full`} />
    <div className={`${door} right-0 translate-x-full`} />
    <p
      className={`${onDoors} absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center text-sm text-balance text-white opacity-0`}
    >
      <span className="text-xl">
        <Icon name={icon} />
      </span>
      {text}
    </p>
  </div>
);

const ProjectCard = ({ project }: { project: Project }) => {
  const { title, description, technologies, highlight, note, link, extraLink } =
    project;

  return (
    <li
      className={`group relative flex flex-col gap-4 rounded border-2 border-white p-5 wrap-anywhere md:max-lg:last:odd:col-span-2 md:max-lg:last:odd:mx-auto md:max-lg:last:odd:w-[calc((100%-1.5rem)/2)] ${
        link
          ? "transition-[scale] duration-150 motion-safe:active:scale-97"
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
        <div className="flex items-center justify-between text-sm text-white">
          <p className="flex items-center gap-2">
            <Icon name={link.icon} />
            {link.label}
          </p>
          {extraLink && (
            // Shown on top of the closed doors. Touch screens never close them,
            // so there it is always visible.
            <p
              className={`${onDoors} relative z-1 [@media(hover:hover)]:opacity-0`}
            >
              <a
                href={extraLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="-m-3 flex items-center gap-2 p-3 transition-colors hover:text-mint focus-visible:-outline-offset-4"
              >
                <Icon name={extraLink.icon} />
                {extraLink.label}
              </a>
            </p>
          )}
        </div>
      ) : (
        <p className="flex items-center gap-2 text-sm">
          <Icon name="lock" />
          <span className="text-balance">{note}</span>
        </p>
      )}
      <Doors
        icon={link ? link.icon : "lock"}
        text={link ? `open ${link.label}` : note}
      />
    </li>
  );
};

export const MyProjectsSection = () => (
  <Section id="projects" title="PROJECTS">
    {/* All rows are as tall as the tallest one, so every card has the same size.
        With two columns, a card left alone in the last row is centered. */}
    <ul className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </ul>
  </Section>
);
