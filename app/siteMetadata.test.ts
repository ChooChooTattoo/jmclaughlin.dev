import { describe, expect, it } from "vitest";
import { siteMetadata } from "./siteMetadata";

describe("site metadata", () => {
  it("describes a profile site, not a portfolio", () => {
    const { title, description, openGraph } = siteMetadata;
    const wording = [
      title,
      description,
      openGraph?.title,
      openGraph?.description,
      openGraph?.siteName,
    ];

    for (const text of wording) {
      expect(text).toEqual(expect.any(String));
      expect(String(text)).not.toMatch(/portfolio/i);
    }
  });

  it("points link previews at the site root", () => {
    expect(siteMetadata.openGraph?.url).toBe("https://jmclaughlin.dev/");
  });
});
