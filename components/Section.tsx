import { sectionHeadingId } from "./sectionHeadingId";

interface SectionProps {
  id: string;
  heading: string;
  /** Widens the centred column, for content laid out as a multi-column grid. */
  wide?: boolean;
  children: React.ReactNode;
}

/** The shell shared by the profile sections below the Hero: landmark, spacing, centred column and heading. */
export default function Section({ id, heading, wide = false, children }: SectionProps): React.JSX.Element {
  const headingId = sectionHeadingId(id);

  return (
    <section id={id} aria-labelledby={headingId} className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
      <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-3xl"} w-full`}>
        <h2 id={headingId} className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">{heading}</h2>
        {children}
      </div>
    </section>
  );
}
