// @vitest-environment node
import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

/**
 * Words GLOSSARY.md retires, each with the only files allowed to name it:
 * the glossary that defines the rule, the standards that point at it, and
 * the tests that enforce it.
 */
const RETIRED_TERMS = [
  {
    term: "portfolio",
    allowedIn: ["GLOSSARY.md", "CODING_STANDARDS.md", "glossary.test.ts", "app/siteMetadata.test.ts"],
  },
] as const;

/** Files in the repo (tracked, or new and not ignored) that contain `term`, case ignored. */
function filesMentioning(term: string): string[] {
  try {
    return execFileSync("git", ["grep", "--untracked", "-l", "-i", "-I", "-F", "--", term], {
      encoding: "utf8",
    })
      .split("\n")
      .filter(Boolean);
  } catch (error) {
    // git grep exits 1 when nothing matches; anything else is a real failure.
    if ((error as { status?: number }).status === 1) return [];
    throw error;
  }
}

describe("retired glossary terms", () => {
  it.each(RETIRED_TERMS)("no file outside the allowed ones says '$term'", ({ term, allowedIn }) => {
    const allowed = new Set<string>(allowedIn);
    expect(filesMentioning(term).filter((file) => !allowed.has(file))).toEqual([]);
  });
});
