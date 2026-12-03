import "server-only";
import { asc, eq, sql } from "drizzle-orm";
import getDb from "@/db/getDb";
import galleryPhotos from "@/db/tables/galleryPhotos";
import homepageSections, {
  type HomepageSection,
} from "@/db/tables/homepageSections";
import projects from "@/db/tables/projects";
import videos from "@/db/tables/videos";
import requireAdminSession from "@/lib/requireAdminSession";

export type AdminHomepageSectionSummary = Pick<
  HomepageSection,
  "id" | "kind" | "title"
> & { itemCount: number };

// How many videos, projects or photos each section holds: empty sections are hidden on the
// site, and only empty ones can be deleted. $count qualifies its columns with table names,
// which a hand-written subquery here wouldn't (every table has an "id").
const getAdminHomepageSectionSummaries = async (): Promise<
  AdminHomepageSectionSummary[]
> => {
  await requireAdminSession();
  const database = getDb();
  const itemCount = sql<number>`case ${homepageSections.kind}
    when 'videos' then ${database.$count(videos)}
    when 'projects' then ${database.$count(projects, eq(projects.sectionId, homepageSections.id))}
    else ${database.$count(galleryPhotos, eq(galleryPhotos.sectionId, homepageSections.id))}
  end`.mapWith(Number);

  return database
    .select({
      id: homepageSections.id,
      kind: homepageSections.kind,
      title: homepageSections.title,
      itemCount,
    })
    .from(homepageSections)
    .orderBy(asc(homepageSections.position));
};

export default getAdminHomepageSectionSummaries;
