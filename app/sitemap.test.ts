import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the profile page at the site root", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toEqual(["https://jmclaughlin.dev/"]);
  });
});
