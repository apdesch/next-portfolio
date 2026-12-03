import { sql } from "drizzle-orm";
import { integer, pgTable, text, uniqueIndex } from "drizzle-orm/pg-core";
// Relative imports with extensions so the seed script can load these files in plain Node.
import homepageSectionKind from "./homepageSectionKind.ts";
import timestamps from "./timestamps.ts";

// The home page's sections, top to bottom by position, each with its own heading.
const homepageSections = pgTable(
  "homepage_sections",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    kind: homepageSectionKind().notNull(),
    title: text().notNull(),
    position: integer().notNull(),
    ...timestamps,
  },
  // Every video belongs to the one videos section, so a second one could never fill.
  (table) => [
    uniqueIndex("homepage_sections_one_videos_section")
      .on(table.kind)
      .where(sql`${table.kind} = 'videos'`),
  ],
);

export type HomepageSection = typeof homepageSections.$inferSelect;

export default homepageSections;
