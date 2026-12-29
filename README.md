# Tejaswi — Product & UI/UX Designer Portfolio

A complete TanStack Start portfolio with a home page, project case-study dialogs, a résumé page, local portrait and artwork, and a downloadable PDF résumé.

## Run locally

Requirements: [Bun](https://bun.sh/) 1.x.

```sh
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite.

## Deploy to Vercel

1. Extract this ZIP and push the folder to a new GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep **Root Directory** at the repository root. The included `vercel.json` sets the build command to `bun run build`.
4. Deploy. `vite.config.ts` uses the Nitro `vercel` preset, so the build produces Vercel's native output in `.vercel/output`.
5. No environment variables are required for this portfolio.

The résumé PDF and images are served locally from `public/assets`; the deployment does not depend on Lovable's asset URLs.

## Checks

```sh
bun run test
bun run build
```
