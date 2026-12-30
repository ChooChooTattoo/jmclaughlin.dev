import Section from "./Section";

interface AboutProps {
  id: string;
  content: string;
}

export default function About({ id, content }: AboutProps): React.JSX.Element {
  return (
    <Section id={id} heading="About">
      <p className="mt-6 text-base leading-relaxed text-foreground/80 sm:mt-8 sm:text-lg md:text-xl lg:mt-10">
        {content}
      </p>
    </Section>
  );
}
