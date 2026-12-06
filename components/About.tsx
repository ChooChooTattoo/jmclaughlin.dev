import { sectionHeadingId } from "./sectionHeadingId";

interface AboutProps {
  id: string;
  content: string;
}

export default function About({ id, content }: AboutProps): React.JSX.Element {
  return (
    <section id={id} aria-labelledby={sectionHeadingId(id)} className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-3xl w-full">
        <h2 id={sectionHeadingId(id)} className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">About</h2>
        <p className="mt-6 text-base leading-relaxed text-foreground/80 sm:mt-8 sm:text-lg md:text-xl lg:mt-10">
          {content}
        </p>
      </div>
    </section>
  );
}
