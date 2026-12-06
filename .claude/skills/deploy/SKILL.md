---
name: deploy
description: Deploy jmclaughlin.dev to GitHub Pages: shipping a change (merge to main), redeploying, checking a deploy, or changing the deploy trigger branch.
---

# Deploying jmclaughlin.dev

A deploy is a merge to `main`. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site in CI and publishes `out/` to GitHub Pages. `out/` is a build artifact (gitignored), so it never goes in a commit.

## Ship a change

1. Run `npm run build` on the branch. CI runs the same build, so a local failure is a failed deploy.
2. Merge the PR into `main`. A ruleset on `main` blocks force-pushes and deletion, so changes reach it through PR merges.
3. Watch the deploy: `gh run list --workflow deploy.yml -L 1`, then `gh run watch <run-id>`. Done when the run concludes `success` and https://jmclaughlin.dev shows the change.

To redeploy `main` without a new commit: `gh workflow run deploy.yml`.

## Custom domain

The domain is set in **Settings → Pages → Custom domain**. Pages deployed from a workflow ignore CNAME files, so `public/CNAME` (copied into `out/`) only records it. `public/.nojekyll` stops Pages from running Jekyll on the build.

## Gotcha: changing the deploy trigger branch

The trigger branch is set in two places, and both must name the same branch:

1. The `branches:` list in `.github/workflows/deploy.yml`
2. The allowed branch in **Settings → Environments → github-pages** on GitHub

When they differ, the deploy job is rejected with a protection-rule error. Move the `main` ruleset to the new branch at the same time.
