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
- **Backups:** Neon's free plan only restores the last few hours, so run `pnpm db:backup` now and
  then, and before a risky migration. It asks for the production URL (Neon > Connect, production
  branch) and saves every table to `~/portfolio-backups/`, except temporary sign-in records. The
  file holds the admin email and password hash: keep it private, and keep a copy on another
  drive. Uploaded files (Vercel Blob) aren't included, only their addresses.
- **Restoring a backup:** run the file's SQL in Neon's SQL Editor on the branch to restore. It
  replaces everything in that database, or changes nothing if it fails. The tables must match
  the backup's date, so a new database needs `pnpm db:migrate` first. Then redeploy, so the
  public pages are rebuilt.
- **Files (Vercel Blob):** production `next-portfolio-blob`; preview and development
  `next-portfolio-blob-dev`. Deletes only touch the deployment's own store.
- **Sign-in (Better Auth):** each environment has its own `BETTER_AUTH_SECRET`. Only development
  sets `BETTER_AUTH_URL`; production uses `VERCEL_PROJECT_PRODUCTION_URL`, which is fixed at build
  time, so redeploy after changing the production domain.
- **Two-step sign-in:** the authenticator secret and backup codes are encrypted with that
  environment's `BETTER_AUTH_SECRET`. Turn it off before changing the production secret, then
  set it up again. Previews copy production's rows but can't read them, so they skip the code
  step (`isTwoFactorAvailable`). A development branch reset from production needs the same.
  Locked out (app and backup codes lost, or the secret changed)? `pnpm admin:disable-2fa` turns
  it off with only database access. It uses `.env.local`; for production, prefix it with
  `DATABASE_URL='<production URL>'`, which wins over the file.
- Secrets live in Vercel project settings, never in the repo.
