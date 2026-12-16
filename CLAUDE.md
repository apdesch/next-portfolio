# Portfolio

apdesch.com: Next.js 16 (App Router, Cache Components), TypeScript strict, Tailwind v4, Drizzle on
Neon Postgres, Better Auth, Vercel. pnpm.

- My name is **Adam Deschamp**, never "Adam Desch" (the `apdesch` handle is fine). American English.
- Docs: `docs/design.md` (public), `docs/admin.md`, `docs/seo.md`, `docs/hosting.md`,
  `docs/roadmap.md`. Read the one a task touches, not all of them.

## Design

- The public design is mine: follow `docs/design.md` and keep the heading hierarchy (a heading is
  always smaller than its section's). Ask before any visible change to the public site.
- The admin has its own design (`docs/admin.md`) and must support dark mode.

## Code

ESLint and Knip enforce most style rules. Beyond those:

- Functional and immutable: pure functions, side effects in clearly named modules.
- Descriptive names, no abbreviations. Functions start with a verb; booleans with `is`, `has` or
  `should`. Files are named after their default export.
- React components are typed with `FC`. Comments explain why, never what.
- Only what the task needs: no speculative options, no helper until it's used twice.
- Ask before adding a dependency.
- **Security:** admin pages read only through `src/db/admin/`, and every admin Server Action that
  changes data calls `requireAdminSession()` first.

## Working with me

- Plan non-trivial changes first and wait for my OK.
- Never commit without my approval (show the diff summary and message). No push without my OK.
- After changes run `pnpm check`; also `pnpm build` when pages or data change.
- Security issue or risky edge case: stop and give me options.

## Commands

- `pnpm dev`, `pnpm build`, `pnpm check` (lint, typecheck, test, knip, format:check), `pnpm format`
- `pnpm db:generate --name <change>`, `pnpm db:migrate` (development database; see the
  `migration` skill)
- `pnpm db:backup`, `pnpm admin:create`, `pnpm admin:reset-password`, `pnpm admin:disable-2fa`:
  interactive, so I run them in my own terminal
