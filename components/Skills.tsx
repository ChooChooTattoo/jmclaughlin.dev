import type { SkillCategory } from "@/content/profile";
import { sectionHeadingId } from "./sectionHeadingId";

interface SkillsProps {
  id: string;
  skillCategories: readonly SkillCategory[];
}

export default function Skills({ id, skillCategories }: SkillsProps): React.JSX.Element {
  return (
    <section id={id} aria-labelledby={sectionHeadingId(id)} className="px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-6xl w-full">
        <h2 id={sectionHeadingId(id)} className="text-center text-2xl font-bold text-foreground sm:text-3xl md:text-4xl lg:text-5xl">Skills & Expertise</h2>
        <div className="mt-8 grid gap-4 grid-cols-1 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.category} className="rounded-lg border border-foreground/10 bg-foreground/5 p-4 sm:p-6">
              <h3 className="text-base font-semibold text-foreground sm:text-lg md:text-xl">{category.category}</h3>
              <ul className="mt-3 space-y-2 sm:mt-4">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-sm text-foreground/80 sm:text-base">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
