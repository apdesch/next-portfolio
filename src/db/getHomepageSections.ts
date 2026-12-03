import "server-only";
import { asc } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import getDb from "@/db/getDb";
import homepageSections, {
  type HomepageSection,
} from "@/db/tables/homepageSections";

// Cached until the admin area calls updateTag("homepage-sections") after a section changes.
const getHomepageSections = async (): Promise<HomepageSection[]> => {
  "use cache";
  cacheLife("max");
  cacheTag("homepage-sections");

  return getDb()
    .select()
    .from(homepageSections)
    .orderBy(asc(homepageSections.position));
};

export default getHomepageSections;
