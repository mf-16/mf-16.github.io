import type { ReactNode } from "react";
import { Icon, type IconName } from "../components/Icon";
import { Section } from "../components/Section";

const contacts: { href: string; label: string; icon: IconName }[] = [
  { href: "mailto:formanekmato@gmail.com", label: "Email", icon: "email" },
  { href: "https://github.com/mf-16", label: "GitHub", icon: "github" },
  {
    href: "https://www.linkedin.com/in/matúš-formánek-ab547027a",
    label: "LinkedIn",
    icon: "linkedin",
  },
  { href: "/cv.pdf", label: "CV", icon: "article" },
];

/** Opens in a new tab, except for email links, which would leave it blank. */
const newTab = (href: string) =>
  href.startsWith("mailto:")
    ? {}
    : { target: "_blank", rel: "noopener noreferrer" };

const TextLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    {...newTab(href)}
    className="font-bold text-white underline underline-offset-4 transition-colors hover:text-mint"
  >
    {children}
  </a>
);

export const AboutMeSection = () => (
  <Section id="about" title="whoami" headingLevel="h1">
    {/* Wide enough to hold its own under the big title. */}
    <div className="mx-auto leading-relaxed md:w-[65vw] md:max-w-full">
      <p>
        Hi :), my name is Matthew and I am a software developer with a Bc. from
        Masaryk University in{" "}
        <TextLink href="https://www.fi.muni.cz/admission/bc/programming-and-development.html.en">
          Programming and Application Development
        </TextLink>
        . Currently, I'm studying{" "}
        <TextLink href="https://www.fi.muni.cz/admission/mgr/software-engineering.html.en">
          software engineering
        </TextLink>{" "}
        at Masaryk University, specializing in Software Systems Design and
        Development, and I also teach{" "}
        <TextLink href="https://is.muni.cz/course/fi/PV179">
          PV179 System Development in C#/.NET
        </TextLink>{" "}
        there. C# is my main language, mostly with ASP.NET, and I use Omarchy
        Linux. I am passionate about AI development and open source. I'm also a
        Liverpool FC fan, I enjoy football, basketball, darts and golf, and I
        like to listen to music, mainly hip-hop and EDM.
      </p>
      <ul className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-2">
        {contacts.map(({ href, label, icon }) => (
          <li key={href}>
            <a
              href={href}
              {...newTab(href)}
              className="flex items-center gap-2 py-2 text-white transition-colors hover:text-mint"
            >
              <Icon name={icon} />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);
