import "server-only";
import { and, eq } from "drizzle-orm";
import getDb from "@/db/getDb";
import type { HomepageSectionKind } from "@/db/tables/homepageSectionKind";
import homepageSections from "@/db/tables/homepageSections";

// The database only knows a project or photo points at some section, so saves check the
// kind too: a project can't land in a gallery section, or a photo in a projects section.
const isHomepageSectionOfKind = async (
  sectionId: number,
  kind: HomepageSectionKind,
): Promise<boolean> => {
  const [section] = await getDb()
    .select({ id: homepageSections.id })
    .from(homepageSections)
    .where(
      and(eq(homepageSections.id, sectionId), eq(homepageSections.kind, kind)),
    );
  return section !== undefined;
};

export default isHomepageSectionOfKind;
