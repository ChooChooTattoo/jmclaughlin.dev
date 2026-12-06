import { Fragment } from "react";
import type { Profile } from "@/content/profile";
import Nav, { type NavLink } from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";

interface ProfilePageProps {
  profile: Profile;
}

interface PageSection {
  id: string;
  /** Sections with a nav label get a link in the primary nav. */
  navLabel?: string;
  render: (id: string) => React.ReactNode;
}

function profileSections(profile: Profile): readonly PageSection[] {
  return [
    {
      id: "hero",
      render: (id) => (
        <Hero
          id={id}
          headline={profile.hero.headline}
          valueProposition={profile.hero.valueProposition}
        />
      ),
    },
    { id: "about", render: (id) => <About id={id} content={profile.about.content} /> },
    { id: "skills", render: (id) => <Skills id={id} skillCategories={profile.skillCategories} /> },
    {
      id: "experience",
      navLabel: "Experience",
      render: (id) => <Experience id={id} entries={profile.experience} />,
    },
    ...(profile.projects.length > 0
      ? [
          {
            id: "projects",
            navLabel: "Projects",
            render: (id: string) => <Projects id={id} projects={profile.projects} />,
          },
        ]
      : []),
    {
      id: "contact",
      navLabel: "Contact",
      render: (id) => <Contact id={id} links={profile.contactLinks} />,
    },
  ];
}

function navLinksFor(sections: readonly PageSection[]): readonly NavLink[] {
  return sections.flatMap(({ id, navLabel }) =>
    navLabel ? [{ label: navLabel, href: `#${id}` }] : [],
  );
}

export default function ProfilePage({ profile }: ProfilePageProps): React.JSX.Element {
  const sections = profileSections(profile);

  return (
    <>
      <Nav links={navLinksFor(sections)} />
      <main>
        {sections.map(({ id, render }) => (
          <Fragment key={id}>{render(id)}</Fragment>
        ))}
      </main>
    </>
  );
}
