import type { ReactNode } from "react";

export type SectionProps = {
  id: string;
  title: string;
  /** The first section holds the page's main heading. */
  headingLevel?: "h1" | "h2";
  children: ReactNode;
};

export const Section = ({
  id,
  title,
  headingLevel: Heading = "h2",
  children,
}: SectionProps) => (
  <section
    id={id}
    // Fills the screen below the menu, which is 3.5rem tall.
    className="flex min-h-[calc(100svh-3.5rem)] flex-col pt-10 pb-14 sm:pt-14 sm:pb-20"
  >
    <Heading className="mb-8 text-center text-title font-bold text-white uppercase sm:mb-14">
      {title}
    </Heading>
    <div className="m-auto w-full max-w-6xl px-5">{children}</div>
  </section>
);
