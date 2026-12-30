# Coding standards

The rules `/code-review` checks a change against on its Standards axis. They are judgement calls: anything lint, the type checker or a test already enforces lives in that tool, not here.

Commit messages, branching and general engineering defaults come from the user's global rules (`~/.claude/rules/common.md`).

## Vocabulary

- Use the terms in `GLOSSARY.md` (profile site, Experience, Project) in code, tests, docs and commit messages. A new domain term goes into the glossary in the same change.
- Retired words are enforced by `glossary.test.ts`. To retire another word, add it there.

## Content and components

- All profile content lives in `content/profile.ts`, typed by the types exported there. Components hold no profile content, including the person's name.
- Components in `components/` are presentation-only: they receive all data as props, using those types.
- `ProfilePage` owns the ordered list of sections, and the nav is derived from it. Add or remove a section there, never in the nav.
- Each section component takes its `id` and renders its content inside `Section` (`components/Section.tsx`), which owns the landmark, its label, the spacing, the centred column and the heading. Don't repeat that shell. Hero is the exception: it has its own layout and `h1`, and labels its `<section>` through `aria-labelledby` with the heading id from `sectionHeadingId`.
- Site metadata and the canonical `SITE_URL` live in `app/siteMetadata.ts`, and take the name from the profile content.

## Tests

- Test through the profile page seam: render `ProfilePage` with small fixtures or the real `profile`, and check what a visitor can observe: roles, accessible names, headings, landmarks and link targets, found with `getByRole` and similar queries.
- Check structure against both a fixture and the real `profile`, so a check can't pass on the fixture alone.
- Use no snapshots, and assert no implementation details such as class names, internal component structure or props. A refactor that leaves the page unchanged breaks no test.
- Presentational components get no tests of their own: the `ProfilePage` tests cover them. `app/page.test.tsx` only checks that the route renders the real profile.
- Framework metadata routes are tested by calling them directly and checking what a crawler or link preview sees (`app/siteMetadata.test.ts`, `app/sitemap.test.ts`).
- A behaviour change moves with a test that fails without it, including moving markup between components.

## Docs

Each fact has one home, and other docs point to it:

- `README.md`: the human description: stack, layout, commands, quality gate, deploy, workflow.
- `CLAUDE.md`: pointers and the gotchas no config file reveals.
- `.claude/skills/deploy/SKILL.md`: deploy steps.
- Config files (`package.json`, `next.config.ts`, `vitest.config.mts`, `lighthouserc.json`, the workflows) are the truth for their own values.

A change that makes a doc wrong fixes that doc in the same PR.
