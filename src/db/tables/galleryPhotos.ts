import { integer, pgTable, text } from "drizzle-orm/pg-core";
import homepageSections from "./homepageSections.ts";
import timestamps from "./timestamps.ts";

// No titles or descriptions: gallery photos are image-only.
const galleryPhotos = pgTable("gallery_photos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  src: text().notNull(),
  alt: text().notNull(),
  // Needed for the justified rows and to reserve space while photos load.
  width: integer().notNull(),
  height: integer().notNull(),
  // A gallery section on the home page; the server checks the kind when saving.
  sectionId: integer()
    .notNull()
    .references(() => homepageSections.id),
  position: integer().notNull(),
  ...timestamps,
});

export type GalleryPhoto = typeof galleryPhotos.$inferSelect;

export default galleryPhotos;
