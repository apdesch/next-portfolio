import { describe, expect, it } from "vitest";
import getRestoreSql, { type BackupTable } from "./getRestoreSql";

const sections: BackupTable = {
  name: "sections",
  columns: ["id", "title"],
  identityColumn: "id",
  parents: [],
  rowsJson: `[{"id":1,"title":"Adam's photos"}]`,
};

const photos: BackupTable = {
  name: "photos",
  columns: ["id", "section_id"],
  identityColumn: null,
  parents: ["sections"],
  rowsJson: `[{"id":"a","section_id":1}]`,
};

describe("getRestoreSql", () => {
  it("refills a table after the tables it references", () => {
    const restoreSql = getRestoreSql([photos, sections]);
    expect(restoreSql.indexOf('INSERT INTO "sections"')).toBeLessThan(
      restoreSql.indexOf('INSERT INTO "photos"'),
    );
  });

  it("escapes apostrophes in the content", () => {
    expect(getRestoreSql([sections])).toContain("Adam''s photos");
  });

  it("empties a table without rows to restore, but doesn't refill it", () => {
    const restoreSql = getRestoreSql([sections, { ...photos, rowsJson: null }]);
    expect(restoreSql).toContain('TRUNCATE "sections", "photos";');
    expect(restoreSql).not.toContain('INSERT INTO "photos"');
  });

  it("stops when tables reference each other", () => {
    expect(() =>
      getRestoreSql([{ ...sections, parents: ["photos"] }, photos]),
    ).toThrow("Tables reference each other");
  });
});
