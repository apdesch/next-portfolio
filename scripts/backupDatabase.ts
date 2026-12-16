// Saves the production database to a dated file on this computer, since Neon's free plan can
// only restore the last few hours. Run it yourself with `pnpm db:backup`. It only reads from
// the database. Vercel can't show the production address again once saved, so paste it from
// Neon; it's typed into a hidden prompt and never saved.
import { mkdir, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { neon } from "@neondatabase/serverless";
import createTerminalPrompt from "./createTerminalPrompt.ts";
import getRestoreSql, { type BackupTable } from "./getRestoreSql.ts";

// Outside the project, so a backup can't end up in the public repository.
const backupFolder = join(homedir(), "portfolio-backups");

// Short-lived sign-in records. Restoring old sessions could sign a signed-out browser back in.
const temporaryTables = ["rate_limits", "sessions", "verifications"];

// Every table in the database, rather than the ones in src/db/tables/, so a new table is
// backed up without anyone remembering to add it here.
const tablesQuery = `
  SELECT
    tables.relname::text AS "name",
    ARRAY(
      SELECT attname::text FROM pg_attribute
      WHERE attrelid = tables.oid AND attnum > 0 AND NOT attisdropped
        AND attgenerated = ''
      ORDER BY attnum
    ) AS "columns",
    (
      SELECT attname::text FROM pg_attribute
      WHERE attrelid = tables.oid AND attidentity <> '' AND NOT attisdropped
    ) AS "identityColumn",
    ARRAY(
      SELECT parents.relname::text FROM pg_constraint
      JOIN pg_class AS parents ON parents.oid = confrelid
      WHERE conrelid = tables.oid AND contype = 'f'
    ) AS "parents"
  FROM pg_class AS tables
  WHERE relnamespace = 'public'::regnamespace AND relkind = 'r'
  ORDER BY relname`;

// Neon's pooled and direct addresses for one database differ only by this suffix.
const getDatabaseHost = (databaseUrl: string): string =>
  new URL(databaseUrl).hostname.replace("-pooler.", ".");

const prompt = createTerminalPrompt();
const answer = await prompt.askHidden(
  "Production database URL (Neon > Connect, production branch; typing stays hidden): ",
);
prompt.close();

// Neon's Connect window can copy the address inside a whole `psql '…'` command.
const databaseUrl = /postgres(?:ql)?:\/\/[^\s'"]+/.exec(answer)?.[0];
if (!databaseUrl || !URL.canParse(databaseUrl)) {
  console.error(
    "That isn't a database URL (postgresql://…). Nothing was saved.",
  );
  process.exit(1);
}

const developmentUrl = process.env.DATABASE_URL;
if (
  developmentUrl &&
  getDatabaseHost(databaseUrl) === getDatabaseHost(developmentUrl)
) {
  console.error(
    "That's the development database. Choose the production branch in Neon. Nothing was saved.",
  );
  process.exit(1);
}

const queryDatabase = neon(databaseUrl);
const tables = (await queryDatabase.query(tablesQuery)) as Omit<
  BackupTable,
  "rowsJson"
>[];
if (tables.length === 0) {
  console.error("That database has no tables. Nothing was saved.");
  process.exit(1);
}

// One read-only snapshot, so an edit made during the backup can't leave tables out of step.
const results = await queryDatabase.transaction(
  (transaction) =>
    tables.map((table) =>
      transaction.query(
        `SELECT count(*)::int AS "rowCount", coalesce(json_agg(backup_rows), '[]')::text AS "rowsJson" FROM "${table.name}" AS backup_rows`,
      ),
    ),
  { isolationLevel: "RepeatableRead", readOnly: true },
);
const backups = tables.map((table, index) => {
  const [{ rowCount, rowsJson }] = results[index] as {
    rowCount: number;
    rowsJson: string;
  }[];
  const isTemporary = temporaryTables.includes(table.name);
  return { ...table, rowCount, rowsJson: isTemporary ? null : rowsJson };
});

const createdAt = new Date().toISOString();
const header = `-- apdesch.com database backup, ${createdAt}
-- Private: it holds the admin account's email and password hash.
-- Running this file REPLACES everything in the database. See "Backups" in docs/hosting.md.`;

await mkdir(backupFolder, { recursive: true, mode: 0o700 });
const backupPath = join(
  backupFolder,
  `portfolio-${createdAt.slice(0, 19).replaceAll(":", "-")}.sql`,
);
// Readable only by this computer's user, and never written over an earlier backup.
await writeFile(backupPath, `${header}\n\n${getRestoreSql(backups)}\n`, {
  flag: "wx",
  mode: 0o600,
});

backups.forEach(({ name, rowCount, rowsJson }) =>
  console.log(
    `${name}: ${rowsJson === null ? "skipped (temporary sign-in records)" : `${rowCount} rows`}`,
  ),
);
console.log(`Saved to ${backupPath}`);
