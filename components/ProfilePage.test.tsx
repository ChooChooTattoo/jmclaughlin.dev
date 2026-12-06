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
  projects: { placeholder: "Coming Soon" },
  contactLinks: [
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/example/" },
  ],
};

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
    const nav = screen.getByRole("navigation", { name: "Primary navigation" });
    const sectionTargets = within(nav)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href !== "#");
    const sectionIds = screen.getAllByRole("region").map((section) => `#${section.id}`);

    expect(sectionTargets).toEqual(["#experience", "#projects", "#contact"]);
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
