import type { Project } from "@/content/profile";
import Section from "./Section";

interface ProjectsProps {
  id: string;
  projects: readonly Project[];
}

export default function Projects({ id, projects }: ProjectsProps): React.JSX.Element {
  return (
    <Section id={id} heading="Projects">
      <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8 md:mt-12 lg:space-y-10">
        {projects.map((project) => (
          <article key={project.title} className="border-l-2 border-accent pl-4 sm:pl-6 md:pl-8">
            <h3 className="text-lg font-semibold text-foreground sm:text-xl md:text-2xl">{project.title}</h3>
            <p className="mt-3 text-sm text-foreground/80 sm:text-base md:text-lg">{project.summary}</p>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-accent underline underline-offset-4 transition-colors hover:text-foreground sm:text-base md:text-lg"
              >
                View {project.title}
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
