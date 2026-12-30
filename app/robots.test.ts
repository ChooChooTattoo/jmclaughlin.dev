import { describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots", () => {
  it("allows every crawler everywhere", () => {
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });

  it("points crawlers to the sitemap", () => {
    expect(robots().sitemap).toBe("https://jmclaughlin.dev/sitemap.xml");
  });
});
