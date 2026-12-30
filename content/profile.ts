/**
 * Profile content for the profile site. Edit this file to update what
 * visitors see; components only render what they are given.
 */

export interface HeroContent {
  headline: string;
  valueProposition: string;
}

export interface AboutContent {
  content: string;
}

export interface SkillCategory {
  category: string;
  skills: readonly string[];
}

export interface ExperienceEntry {
  title: string;
  company: string;
  period: string;
  description?: string;
}

/** Something Joe has built, written up for visitors (see GLOSSARY.md). */
export interface Project {
  title: string;
  /** What it is, why it exists and how it was made. */
  summary: string;
  /** Where the Project lives, e.g. its repo. Opens in a new tab, so it must be a web URL. */
  url?: `https://${string}`;
}

export interface ContactLink {
  type: "github" | "linkedin";
  label: string;
  /** Contact links open in a new tab, so they must be web URLs. */
  url: `https://${string}`;
}

export interface Profile {
  hero: HeroContent;
  about: AboutContent;
  skillCategories: readonly SkillCategory[];
  experience: readonly ExperienceEntry[];
  /** The Projects section and its nav link appear only when this is non-empty. */
  projects: readonly Project[];
  contactLinks: readonly ContactLink[];
}

export const profile: Profile = {
  hero: {
    headline: "Joe McLaughlin",
    valueProposition: "Cloud Infrastructure · Site Reliability · Engineering Leadership",
  },
  about: {
    content:
      "Engineering leader with over a decade of experience building and scaling infrastructure, security, and platform engineering teams. Currently at Employ, Inc. Previously led Infrastructure & Security at Niche.com, driving cloud transformation, security initiatives, and platform reliability. Passionate about building resilient systems, fostering high-performing teams, and delivering business value through technical excellence.",
  },
  skillCategories: [
    {
      category: "Cloud & Infrastructure",
      skills: ["AWS", "Cloud Architecture", "Infrastructure as Code", "Platform Engineering"],
    },
    {
      category: "DevOps & SRE",
      skills: ["Kubernetes", "Site Reliability Engineering", "CI/CD Pipelines", "Monitoring & Observability"],
    },
    {
      category: "Security & Compliance",
      skills: ["Security Architecture", "Compliance (SOC 2, GDPR)", "Incident Response", "Risk Management"],
    },
    {
      category: "Leadership",
      skills: ["Engineering Management", "Team Building", "Strategic Planning", "Cross-functional Collaboration"],
    },
  ],
  experience: [
    {
      title: "Director of Engineering",
      company: "Employ, Inc.",
      period: "2025 - Present",
      description: "Leading infrastructure engineering for a talent acquisition platform serving enterprise clients.",
    },
    {
      title: "Director of Engineering, Infrastructure & Security",
      company: "Niche.com",
      period: "2014 - 2025",
      description:
        "Led infrastructure, security, and platform engineering teams. Drove cloud transformation, implemented security and compliance programs, and built scalable systems supporting millions of users.",
    },
    {
      title: "Systems Administrator",
      company: "Decision Software",
      period: "2011 - 2014",
      description: "Managed systems infrastructure and operations for enterprise software solutions.",
    },
    {
      title: "Systems Administrator",
      company: "The Knowland Group",
      period: "2009 - 2011",
      description: "Managed IT infrastructure and systems operations.",
    },
  ],
  projects: [],
  contactLinks: [
    { type: "github", label: "GitHub", url: "https://github.com/ChooChooTattoo" },
    { type: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/jmclaughlin10/" },
  ],
};
