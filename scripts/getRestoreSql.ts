// Builds the SQL that puts a backup back: it empties every table, then refills them. Rows
// travel as JSON that Postgres itself wrote and reads back, so every column type survives
// without type-by-type conversion here.
export type BackupTable = {
  name: string;
  columns: string[];
  // Filled in by Postgres, so restoring old IDs has to move its counter past them.
  identityColumn: string | null;
  // Tables this one references, which must be refilled first.
  parents: string[];
  // A JSON array of rows, or null for a table that is emptied but not backed up.
  rowsJson: string | null;
};

const quoteName = (name: string): string => `"${name.replaceAll('"', '""')}"`;

const quoteText = (text: string): string => `'${text.replaceAll("'", "''")}'`;

const sortParentsFirst = (tables: readonly BackupTable[]): BackupTable[] => {
  if (tables.length === 0) return [];
  const names = new Set(tables.map((table) => table.name));
  const isReady = (table: BackupTable): boolean =>
    table.parents.every(
      (parent) => parent === table.name || !names.has(parent),
    );
  const ready = tables.filter(isReady);
  if (ready.length === 0) {
    throw new Error(`Tables reference each other: ${[...names].join(", ")}.`);
  }
  return [
    ...ready,
    ...sortParentsFirst(tables.filter((table) => !isReady(table))),
  ];
};

const getTableSql = (table: BackupTable): string[] => {
  if (table.rowsJson === null) return [];
  const name = quoteName(table.name);
  const columns = table.columns.map(quoteName).join(", ");
  const insertSql = `INSERT INTO ${name} (${columns})
OVERRIDING SYSTEM VALUE
SELECT ${columns} FROM json_populate_recordset(NULL::${name}, ${quoteText(table.rowsJson)});`;
  if (table.identityColumn === null) return [insertSql];
  return [
    insertSql,
    `SELECT setval(pg_get_serial_sequence(${quoteText(name)}, ${quoteText(table.identityColumn)}), max(${quoteName(table.identityColumn)})) FROM ${name};`,
  ];
};

// One transaction, so a restore that fails partway leaves the database as it was.
const getRestoreSql = (tables: readonly BackupTable[]): string =>
  [
    "BEGIN;",
    `TRUNCATE ${tables.map((table) => quoteName(table.name)).join(", ")};`,
    ...sortParentsFirst(tables).flatMap(getTableSql),
    "COMMIT;",
  ].join("\n\n");

export default getRestoreSql;
