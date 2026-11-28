---
name: deploy
description: Deploy jmclaughlin.dev to GitHub Pages — build, commit the out/ directory, push to main, and the branch-protection gotcha when changing the trigger branch.
---

# Deploying jmclaughlin.dev

The site deploys to GitHub Pages from the `out/` directory:

1. Build: `npm run build`
2. Commit the `out/` directory changes
3. Push to the `main` branch
4. GitHub Pages serves from the repository root (CNAME file points to jmclaughlin.dev)

The `.nojekyll` file in `/public` prevents GitHub Pages from processing the site with Jekyll.

## Gotcha: changing the deployment trigger branch

The deploy workflow is at `.github/workflows/deploy.yml`. GitHub Pages deployments require two changes when the trigger branch changes:

1. The `branches:` list in the workflow YAML
2. The allowed branch in **Settings → Environments → github-pages** on GitHub

Both must match or the deploy job will be rejected with a protection rule error.
