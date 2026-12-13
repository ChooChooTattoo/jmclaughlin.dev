# CLAUDE.md

Joe McLaughlin's profile site (terms in `GLOSSARY.md`): Next.js 16, static export, GitHub Pages. `README.md` describes the stack, layout, commands, quality gate and deploy.

- **Profile content:** `content/profile.ts`. Edit it there, not in the components.
- **Standards:** `CODING_STANDARDS.md` holds how code, tests and docs are written here. `/code-review` reviews against it.
- **Deploy:** the `deploy` skill.

## Ticket workflow

A ticket is done when its PR merges to `main`. Once `/implement` passes review, push the branch and open the PR (`Closes #N`). Joe merges, or tells you in the conversation to merge a specific PR. Then merge only that PR (`gh pr merge N --merge --delete-branch`) and confirm the deploy succeeds. One confirmation covers one PR, never later ones.

## Gotchas

- `next-env.d.ts` is generated and gitignored: `npm run dev` (Turbopack) and `npm run build` write different content. Typecheck needs it, so `npm run typecheck` runs `next typegen` first.
- `app/layout.tsx` (fonts) can't render in jsdom and is excluded from coverage. Check it against the built site.

## Agent skills

- **Issue tracker:** GitHub Issues for ChooChooTattoo/jmclaughlin.dev, through `gh`. See `docs/agents/issue-tracker.md`.
- **Triage labels:** `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.
- **Domain docs:** single-context, `GLOSSARY.md` and `docs/adr/` at the repo root, created only when needed. See `docs/agents/domain.md`.
