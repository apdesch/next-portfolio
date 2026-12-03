---
name: migration
description: Change the database schema in this repo. Use when editing tables in src/db/tables/, generating or applying a Drizzle migration, or running pnpm db:migrate.
---

1. Edit the table modules in `src/db/tables/`, then run `pnpm db:generate --name <change>`.
2. Read the generated SQL. If existing rows need filling, hand-edit it: add the column nullable,
   fill it, then `SET NOT NULL`. Add a comment saying why.
3. Run `pnpm exec prettier --write drizzle/meta` (Drizzle writes unformatted JSON).
4. Show Adam the SQL and wait for an OK before `pnpm db:migrate`. It applies to the Neon
   `development` branch in `.env.local`.
5. Check the result with a quick query, then run `pnpm build` (pages prerender from the database).

Deploys migrate on their own (`vercel-build` and CI run `drizzle-kit migrate`), so no manual
step is needed for production or previews.

Drizzle gotcha: a column interpolated into raw `sql` renders unqualified; use `database.$count`
or the query builder for correlated subqueries.
