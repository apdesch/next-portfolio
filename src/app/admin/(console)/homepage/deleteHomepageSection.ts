"use server";

import { and, eq, ne, notExists } from "drizzle-orm";
import { updateTag } from "next/cache";
import { notFound } from "next/navigation";
import getDb from "@/db/getDb";
import galleryPhotos from "@/db/tables/galleryPhotos";
import homepageSections from "@/db/tables/homepageSections";
import projects from "@/db/tables/projects";
import isValidId from "@/lib/isValidId";
import requireAdminSession from "@/lib/requireAdminSession";

// Only an empty projects or gallery section is deleted. The checks sit in the DELETE
// itself, so a project or photo added in the meantime can't be left without a section.
const deleteHomepageSection = async (sectionId: number): Promise<void> => {
  await requireAdminSession();
  if (!isValidId(sectionId)) notFound();

  const database = getDb();
  await database
    .delete(homepageSections)
    .where(
      and(
        eq(homepageSections.id, sectionId),
        ne(homepageSections.kind, "videos"),
        notExists(
          database
            .select({ id: projects.id })
            .from(projects)
            .where(eq(projects.sectionId, sectionId)),
        ),
        notExists(
          database
            .select({ id: galleryPhotos.id })
            .from(galleryPhotos)
            .where(eq(galleryPhotos.sectionId, sectionId)),
        ),
      ),
    );
  updateTag("homepage-sections");
};

export default deleteHomepageSection;
