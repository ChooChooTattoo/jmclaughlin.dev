import type { ContactLink } from "@/content/profile";
import Section from "./Section";

interface ContactProps {
  id: string;
  links: readonly ContactLink[];
}

export default function Contact({ id, links }: ContactProps): React.JSX.Element {
  return (
    <Section id={id} heading="Get In Touch">
      <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 md:mt-12 md:gap-6">
        {links.map((link) => (
          <a
            key={link.type}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Contact via ${link.label}`}
            className="inline-flex items-center justify-center rounded-lg border border-accent bg-accent/10 px-5 py-2.5 text-base font-medium text-accent transition-colors hover:bg-accent hover:text-background sm:px-6 sm:py-3 sm:text-lg md:px-8 md:py-4 md:text-xl"
          >
            {link.label}
          </a>
        ))}
      </div>
    </Section>
  );
}
