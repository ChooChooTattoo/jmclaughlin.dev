import type { Project } from "@/content/profile";
import { sectionHeadingId } from "./sectionHeadingId";

interface ProjectsProps {
  id: string;
  projects: readonly Project[];
}

export default function Projects({ id, projects }: ProjectsProps): React.JSX.Element {
  return (
    <section id={id} aria-labelledby={sectionHeadingId(id)} className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-3xl w-full">
        <h2 id={sectionHeadingId(id)} className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">Projects</h2>
        <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-8 md:mt-12 lg:space-y-10">
          {projects.map((project) => (
            <article key={project.title} className="border-l-2 border-accent pl-4 sm:pl-6 md:pl-8">
              <h3 className="text-lg font-semibold text-foreground sm:text-xl md:text-2xl">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-accent"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-3 text-sm text-foreground/80 sm:text-base md:text-lg">{project.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
