# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website for Joe McLaughlin (jmclaughlin.dev), built with Next.js 16 and deployed to GitHub Pages. The site is configured for static export with unoptimized images to support GitHub Pages hosting.

## Architecture

### Static Site Generation

The Next.js configuration (`next.config.ts`) is set up for static export:
- `output: 'export'` - generates static HTML/CSS/JS
- `images: { unoptimized: true }` - required for GitHub Pages
- `trailingSlash: true` - ensures proper routing on static hosts

The `out/` directory contains the built static site for deployment.

### Content Management

**All portfolio content lives in `app/page.tsx`** in a single `siteContent` object. This is the central location for:
- Hero section (headline, value proposition)
- About section content
- Skills categories and individual skills
- Experience entries (job history)
- Contact links

To update site content, edit the `siteContent` object in `app/page.tsx`, not the individual component files.

### Component Structure

Components in `/components` are presentation-only and receive all data as props. Components are intentionally simple with no internal state or data fetching.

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

## Testing convention

- Test the rendered profile page (`app/page.tsx`, next to it in `app/page.test.tsx`) by what a visitor can observe: roles, accessible names, headings, landmarks and link targets, found with Testing Library's `getByRole` and similar queries.
- Never use snapshots, and never assert implementation details such as class names, internal component structure or props.
- Presentational components in `/components` get no tests of their own. The page test covers them.
- A refactor that leaves the page unchanged must not break any test.
- `app/layout.tsx` (fonts, metadata) can't render in jsdom and is excluded from coverage. Check it against the built site instead.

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
