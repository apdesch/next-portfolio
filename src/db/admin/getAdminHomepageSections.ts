import "server-only";
import { asc } from "drizzle-orm";
import getDb from "@/db/getDb";
import homepageSections, {
  type HomepageSection,
} from "@/db/tables/homepageSections";
import requireAdminSession from "@/lib/requireAdminSession";

// In home page order, checked against the session like every admin read.
const getAdminHomepageSections = async (): Promise<HomepageSection[]> => {
  await requireAdminSession();
  return getDb()
    .select()
    .from(homepageSections)
    .orderBy(asc(homepageSections.position));
};

export default getAdminHomepageSections;
