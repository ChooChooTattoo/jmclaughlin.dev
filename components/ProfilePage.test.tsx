import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { type Profile, profile } from "@/content/profile";
import ProfilePage from "./ProfilePage";

const fixture: Profile = {
  hero: { headline: "Ada Lovelace", valueProposition: "Analytical Engines" },
  about: { content: "First programmer." },
  skillCategories: [{ category: "Mathematics", skills: ["Algorithms"] }],
  experience: [
    { title: "Collaborator", company: "Analytical Engine", period: "1842 - 1843" },
  ],
  projects: [
    { title: "Note G", summary: "An algorithm for computing Bernoulli numbers." },
  ],
  contactLinks: [
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/example/" },
  ],
};

/** The nav's links to page sections, in order, leaving out the home link. */
function navSectionTargets(): (string | null)[] {
  const nav = screen.getByRole("navigation", { name: "Primary navigation" });
  return within(nav)
    .getAllByRole("link")
    .map((link) => link.getAttribute("href"))
    .filter((href) => href !== "#");
}

describe("ProfilePage", () => {
  it("shows the profile's headline as the top-level heading", () => {
    render(<ProfilePage profile={fixture} />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Ada Lovelace" }),
    ).toBeInTheDocument();
  });

  it("has a primary navigation landmark outside the main content", () => {
    render(<ProfilePage profile={fixture} />);

    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(screen.getByRole("main")).not.toContainElement(nav);
  });

  it("links to Experience from the nav, with no Resume label", () => {
    render(<ProfilePage profile={fixture} />);
    const nav = screen.getByRole("navigation", { name: "Primary navigation" });

    expect(within(nav).getByRole("link", { name: "Experience" })).toBeInTheDocument();
    expect(screen.queryByText(/resume/i)).not.toBeInTheDocument();
  });
});

describe("ProfilePage projects", () => {
  it("shows no Projects section or nav link when there are no Projects", () => {
    render(<ProfilePage profile={{ ...fixture, projects: [] }} />);
    const nav = screen.getByRole("navigation", { name: "Primary navigation" });

    expect(screen.queryByRole("region", { name: "Projects" })).not.toBeInTheDocument();
    expect(within(nav).queryByRole("link", { name: "Projects" })).not.toBeInTheDocument();
  });
});

describe("ProfilePage projects with the real profile", () => {
  it("shows no Coming Soon placeholder", () => {
    render(<ProfilePage profile={profile} />);

    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
  });
});

describe("ProfilePage projects with one Project", () => {
  it("opens the Project URL in a new tab using the Project title as the link name", () => {
    const url = "https://example.org/note-g";
    render(
      <ProfilePage
        profile={{ ...fixture, projects: [{ ...fixture.projects[0], url }] }}
      />,
    );
    const projects = within(screen.getByRole("region", { name: "Projects" }));
    const link = projects.getByRole("link", { name: "Note G" });

    expect(link).toHaveAttribute("href", url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(link).toHaveAttribute("rel", expect.stringContaining("noreferrer"));
  });

  it("keeps a Project without a URL as plain text", () => {
    render(<ProfilePage profile={fixture} />);
    const projects = within(screen.getByRole("region", { name: "Projects" }));

    expect(projects.getByRole("heading", { name: "Note G" })).toBeInTheDocument();
    expect(projects.queryByRole("link")).not.toBeInTheDocument();
  });

  it("shows the Project in a Projects section", () => {
    render(<ProfilePage profile={fixture} />);
    const projects = within(screen.getByRole("region", { name: "Projects" }));

    expect(projects.getByRole("heading", { level: 3, name: "Note G" })).toBeInTheDocument();
    expect(
      projects.getByText("An algorithm for computing Bernoulli numbers."),
    ).toBeInTheDocument();
  });

  it("links to the Projects section from the nav, in page order", () => {
    render(<ProfilePage profile={fixture} />);
    const sectionTargets = navSectionTargets();

    expect(sectionTargets).toEqual(["#experience", "#projects", "#contact"]);
  });
});

describe("ProfilePage contact with the real profile", () => {
  it("lists exactly GitHub and LinkedIn, with GitHub pointing at ChooChooTattoo", () => {
    render(<ProfilePage profile={profile} />);
    const contact = within(screen.getByRole("region", { name: "Get In Touch" }));

    expect(contact.getAllByRole("link")).toHaveLength(2);
    expect(contact.getByRole("link", { name: "Contact via GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ChooChooTattoo",
    );
    expect(contact.getByRole("link", { name: "Contact via LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jmclaughlin10/",
    );
  });

  it("has no mailto link anywhere on the page", () => {
    render(<ProfilePage profile={profile} />);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));

    expect(hrefs.filter((href) => href?.startsWith("mailto:"))).toEqual([]);
  });
});

describe.each([
  ["a fixture", fixture],
  ["the real profile", profile],
])("ProfilePage structure with %s", (_, content) => {
  it("points every nav link at a rendered section", () => {
    render(<ProfilePage profile={content} />);
    const sectionTargets = navSectionTargets();
    const sectionIds = screen.getAllByRole("region").map((section) => `#${section.id}`);

    expect(sectionTargets).not.toHaveLength(0);
    for (const target of sectionTargets) {
      expect(sectionIds).toContain(target);
    }
  });

  it("makes every section a landmark named by its heading", () => {
    render(<ProfilePage profile={content} />);
    const sectionHeadings = [
      ...screen.getAllByRole("heading", { level: 1 }),
      ...screen.getAllByRole("heading", { level: 2 }),
    ];

    expect(screen.getAllByRole("region")).toHaveLength(sectionHeadings.length);
    for (const heading of sectionHeadings) {
      const name = heading.textContent ?? "";
      expect(screen.getByRole("region", { name })).toContainElement(heading);
    }
  });
});
