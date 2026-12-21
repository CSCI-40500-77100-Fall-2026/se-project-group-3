# Deployment

The continuous delivery and deployment (CD) this group added, so that each
commit to the default branch is built and deployed automatically.

## Deployments

https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/deployments

Every push to `main` runs the [CD workflow](../.github/workflows/cd.yml), which
creates a deployment to the `production` environment listed on that page.

## Deployment Workflow

https://github.com/CSCI-40500-77100-Fall-2026/se-project-group-3/blob/84f11e84e872af064a27dbd5e0a0a88a10d0ac9d/.github/workflows/cd.yml#L3-L23

- **Triggered by commits to the default branch:** lines 3–6 (`on: push:
  branches: [main]`) start the workflow on every push to `main`.
- **Deploys only if CI passes:** line 19 runs our CI workflow
  (`uses: ./.github/workflows/ci.yml`) as the `ci` job, and line 23
  (`needs: ci`) makes the `deploy` job wait for it. If any test fails, the
  `ci` job fails and the deploy job never runs.

The deploy job then builds the React client with the Vercel CLI and deploys it
to Vercel production (`vercel pull` → `vercel build --prod` →
`vercel deploy --prebuilt --prod`).

## Live Deployment

https://se-project-group-3-henna.vercel.app/
