# Hosting

Vercel Hobby, project `next-portfolio`, connected to GitHub; apdesch.com (DNS on Vercel).

- **Deploys:** merges to `main` go to production; every PR gets a preview. CI (GitHub Actions)
  runs lint, typecheck, tests, Knip, Prettier, migrate and build. `main` requires a PR and a
  passing CI check.
- **Builds:** `vercel-build` runs `drizzle-kit migrate && next build`, so each deploy migrates its
  own database. Node 24.
- **Database (Neon `next-portfolio-db`):** production uses `main`, previews get
  `preview/<branch>` copies, `.env.local` uses `development`, CI uses `ci` (secrets
  `CI_DATABASE_URL`, `CI_DATABASE_URL_UNPOOLED`). `vercel env pull .env.local` fetches local
  variables.
- **Files (Vercel Blob):** production `next-portfolio-blob`; preview and development
  `next-portfolio-blob-dev`. Deletes only touch the deployment's own store.
- **Sign-in (Better Auth):** each environment has its own `BETTER_AUTH_SECRET`. Only development
  sets `BETTER_AUTH_URL`; production uses `VERCEL_PROJECT_PRODUCTION_URL`, which is fixed at build
  time, so redeploy after changing the production domain.
- Secrets live in Vercel project settings, never in the repo.
