import { pgEnum } from "drizzle-orm/pg-core";

// What a home page section lists. Its own module because drizzle-kit only creates enums
// that a schema file exports.
const homepageSectionKind = pgEnum("homepage_section_kind", [
  "videos",
  "projects",
  "gallery",
]);

export type HomepageSectionKind =
  (typeof homepageSectionKind.enumValues)[number];

export default homepageSectionKind;
