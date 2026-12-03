"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { notFound } from "next/navigation";
import getDb from "@/db/getDb";
import homepageSections from "@/db/tables/homepageSections";
import isValidId from "@/lib/isValidId";
import parseHomepageSectionForm, {
  type HomepageSectionFormState,
} from "@/lib/parseHomepageSectionForm";
import requireAdminSession from "@/lib/requireAdminSession";

// Each row binds its section's ID. Only the title changes; a section keeps its kind.
const renameHomepageSection = async (
  sectionId: number,
  _previousState: HomepageSectionFormState,
  formData: FormData,
): Promise<HomepageSectionFormState> => {
  await requireAdminSession();
  if (!isValidId(sectionId)) notFound();
  const result = parseHomepageSectionForm(formData);
  if (!result.isValid) {
    return { fieldErrors: result.fieldErrors, isSaved: false };
  }

  await getDb()
    .update(homepageSections)
    .set({ title: result.values.title })
    .where(eq(homepageSections.id, sectionId));
  updateTag("homepage-sections");
  return { fieldErrors: {}, isSaved: true };
};

export default renameHomepageSection;
