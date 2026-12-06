# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Joe McLaughlin's profile site (jmclaughlin.dev; see `GLOSSARY.md`: a profile site, not a portfolio), built with Next.js 16 and deployed to GitHub Pages. The site is configured for static export with unoptimized images to support GitHub Pages hosting.

## Architecture

### Static Site Generation

The Next.js configuration (`next.config.ts`) is set up for static export:
- `output: 'export'` - generates static HTML/CSS/JS
- `images: { unoptimized: true }` - required for GitHub Pages
- `trailingSlash: true` - ensures proper routing on static hosts

The `out/` directory contains the built static site for deployment.

`app/sitemap.ts` generates `sitemap.xml` at build time (`force-static`, required by `output: 'export'`); its `lastmod` is the build date. `public/robots.txt` points crawlers at it.

### Content Management

**All profile content lives in `content/profile.ts`**: the `profile` object, plus a named type for each piece (`HeroContent`, `AboutContent`, `SkillCategory`, `ExperienceEntry`, `Project`, `ContactLink`, and `Profile` for the whole). To update the profile site, edit that file, not the components. The type checker rejects content that doesn't fit what the page expects.

Site metadata (title, description, Open Graph) and the canonical `SITE_URL` live in `app/siteMetadata.ts`. The name in them comes from `profile.hero.headline`; `app/layout.tsx` only re-exports the metadata.

### Component Structure

- `components/ProfilePage.tsx` takes the whole `Profile` as one prop and renders the full page, nav included. `app/page.tsx` only passes the real `profile` in.
- `ProfilePage` holds the ordered list of sections. Each section has an anchor id, and a nav label if it belongs in the nav. Nav links are derived from that list, so they always point at a rendered section. Add or remove a section there.
- Each section component takes its `id`, renders a `<section>` with that id, and is labelled by its own heading (`aria-labelledby`, with the heading id from `sectionHeadingId`).
- Components in `/components` are presentation-only: they receive all data as props, using the types from `content/profile.ts`.

### Image Optimization

Use the custom optimization script before adding images to production:
```bash
npm run optimize:images
```

This script (in `/scripts/optimize-images.js`):
- Compresses JPEG, PNG, and GIF files
- Creates WebP versions for modern browsers
- Reports file size savings
- Maintains originals as fallbacks

See `/scripts/README.md` for detailed documentation on available scripts.

## Quality gate

Every PR and every push to `main` runs `.github/workflows/quality-gate.yml`: lint, typecheck, tests with coverage, build. Run the same checks locally:

```bash
npm run lint
npm run typecheck      # runs `next typegen` first, since next-env.d.ts is generated
npm test               # Vitest + Testing Library, once
npm run test:coverage  # fails below 80% (thresholds in vitest.config.mts)
npm run build
```

Every PR also runs `.github/workflows/lighthouse.yml` (check name `Lighthouse budget`): Lighthouse CI against the built static export in `out/`, failing below 90 in Performance, Accessibility, Best Practices or SEO. The budget lives in `lighthouserc.json`. Run it locally after a build with `npm run lighthouse` (needs Chrome); reports land in `.lighthouseci/reports/` and, in CI, in the `lighthouse-reports` artifact.

## Testing convention

- Test through the profile page seam: render `ProfilePage` (`components/ProfilePage.test.tsx`) with small fixtures or the real `profile`, and check what a visitor can observe: roles, accessible names, headings, landmarks and link targets, found with Testing Library's `getByRole` and similar queries.
- Never use snapshots, and never assert implementation details such as class names, internal component structure or props.
- Presentational components in `/components` get no tests of their own. The `ProfilePage` tests cover them. `app/page.test.tsx` only checks the route renders the real profile.
- A refactor that leaves the page unchanged must not break any test.
- Framework metadata routes are tested by calling them directly and checking what a crawler or link preview sees: `app/siteMetadata.test.ts` (metadata wording) and `app/sitemap.test.ts` (listed URLs).
- `app/layout.tsx` (fonts) can't render in jsdom and is excluded from coverage. Check it against the built site instead.

## Deployment

See the `deploy` skill for deployment steps and the GitHub Pages branch-change gotcha.

## Known Gotchas

### next-env.d.ts

`next-env.d.ts` is auto-managed by Next.js and is gitignored. Running `npm run dev` (Turbopack) and `npm run build` generate different content, so the file must not be committed. It is regenerated automatically by any `next` command, so typecheck must run after a `next` command. `npm run typecheck` runs `next typegen` first for this reason.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for ChooChooTattoo/jmclaughlin.dev, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created only when needed. See `docs/agents/domain.md`.
