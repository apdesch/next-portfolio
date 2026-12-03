import { date, integer, pgTable, text } from "drizzle-orm/pg-core";
// Relative imports with extensions so the seed script can load these files in plain Node.
import homepageSections from "./homepageSections.ts";
import projectCategory from "./projectCategory.ts";
import timestamps from "./timestamps.ts";

// Column names are written in camelCase here; `casing: "snake_case"` in the Drizzle
// client and drizzle.config.ts stores them as snake_case in Postgres.
const projects = pgTable("projects", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  title: text().notNull(),
  // Optional: personal projects have no company (e.g. title "Facebook", company "Meta").
  company: text(),
  category: projectCategory().notNull(),
  // A projects section on the home page; the server checks the kind when saving.
  sectionId: integer()
    .notNull()
    .references(() => homepageSections.id),
  description: text().notNull(),
  skills: text().array().notNull(),
  // Markdown, so future case study pages can include headings, links and images.
  body: text().notNull(),
  imageSrc: text().notNull(),
  imageAlt: text().notNull(),
  imageWidth: integer().notNull(),
  imageHeight: integer().notNull(),
  // Live project link and project date: stored now, shown on future project pages.
  url: text(),
  date: date({ mode: "string" }).notNull(),
  ...timestamps,
});

export type Project = typeof projects.$inferSelect;

export default projects;
