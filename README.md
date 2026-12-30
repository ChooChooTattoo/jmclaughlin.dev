# jmclaughlin.dev

The source of [jmclaughlin.dev](https://jmclaughlin.dev), Joe McLaughlin's profile site: a public professional profile linked from his résumé. It presents Joe and his Experience first, and Projects only when they exist (terms are defined in [`GLOSSARY.md`](GLOSSARY.md)).

The site is also a practice ground for an AI-driven software development lifecycle. Changes go through specs, tickets, test-driven implementation and review, done with Claude Code, and every pull request runs the same automated quality gate.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19 and TypeScript, built as a static export (`output: 'export'`)
- Tailwind CSS 4
- Vitest and Testing Library for tests, with V8 coverage
- ESLint (`eslint-config-next`)
- Lighthouse CI for performance, accessibility, best practices and SEO budgets
- GitHub Actions for CI and deploy, GitHub Pages for hosting
- Dependabot for weekly grouped dependency updates

## How it's organized

| Path | What it holds |
| --- | --- |
| `content/profile.ts` | All profile content, as one typed `profile` object. Edit this to update the profile site. The type checker rejects content that doesn't fit the page. |
| `components/ProfilePage.tsx` | Renders the whole page from a `Profile`. It owns the ordered list of sections, and the nav is derived from it, so every nav link points at a rendered section. |
| `components/` | Presentation-only section components (Hero, About, Skills, Experience, Projects, Contact, Nav). |
| `app/` | The route, site metadata (`siteMetadata.ts`), and the build-time sitemap (`sitemap.ts`) and `robots.txt` (`robots.ts`). |
| `public/` | Static assets, including `.nojekyll` and `CNAME` (a record of the custom domain). |
| `images/` | The hero image's full-size original, and `hero.json`, the one place for its facts (see [`scripts/README.md`](scripts/README.md)). Not served: `scripts/optimize-images.js` generates the versions in `public/`. |
| `scripts/` | Image optimization. See [`scripts/README.md`](scripts/README.md). |

## Run, test and build

Requires Node 24 (see `.nvmrc`).

```bash
npm ci                 # install
npm run dev            # dev server at http://localhost:3000
npm run lint
npm run typecheck      # runs `next typegen` first: next-env.d.ts is generated
npm test               # Vitest, once
npm run test:coverage  # fails below 80% coverage
npm run build          # static export to out/
npm run lighthouse     # Lighthouse CI against out/ (run after a build; needs Chrome)
npm run optimize:images  # regenerate the hero images in public/ from images/
```

Tests check what a visitor can observe through the profile page: headings, landmarks, accessible names and link targets. They use no snapshots and assert no implementation details, so a refactor that leaves the page unchanged breaks no test.

## Quality gate

Every pull request runs two checks:

- **Quality gate** (`.github/workflows/quality-gate.yml`): lint, typecheck, tests with an 80% coverage floor, and the build. It also runs on every push to `main`. It is a required check: `main` accepts changes only through pull requests that pass it.
- **Lighthouse budget** (`.github/workflows/lighthouse.yml`): fails if Performance, Accessibility, Best Practices or SEO scores below 90 on the built site. The budget lives in `lighthouserc.json`. For now it is informational, not required, because the Performance score varies on shared runners.

## Deploy

A merge to `main` is a deploy. `.github/workflows/deploy.yml` builds the static export and publishes `out/` to GitHub Pages. The custom domain (jmclaughlin.dev) is set in the repository's GitHub Pages settings. Pages deployed from a workflow ignore CNAME files, so `public/CNAME` only records the domain. To redeploy without a new commit, run `gh workflow run deploy.yml`.

## How it's built: the AI-SDLC workflow

Work moves through a fixed sequence, with Claude Code and the [mattpocock-skills](https://github.com/mattpocock/skills) plugin doing most of the hands-on work and Joe making the decisions:

1. **Grill.** An idea is questioned until the problem, the scope and the vocabulary are clear. New terms go into `GLOSSARY.md`.
2. **Spec.** The outcome becomes a spec issue with a problem statement, user stories, implementation and testing decisions, and what's out of scope.
3. **Tickets.** The spec is split into small, independently mergeable tickets in GitHub Issues, labelled `ready-for-agent` or `ready-for-human` (see [`docs/agents/`](docs/agents/)).
4. **Implement with TDD.** Each ticket is built test-first at the agreed seam (red, green, refactor) on its own branch.
5. **Review.** The change is reviewed against the repo's standards and against the ticket's spec, and fixes land on top. The PR merges once the required quality gate passes.

[`CODING_STANDARDS.md`](CODING_STANDARDS.md) holds the rules every change is reviewed against, and [`CLAUDE.md`](CLAUDE.md) points agents at what they need.
