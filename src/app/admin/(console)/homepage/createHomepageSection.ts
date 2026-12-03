"use server";

import { updateTag } from "next/cache";
import getDb from "@/db/getDb";
import getNextPositionSql from "@/db/getNextPositionSql";
import homepageSections from "@/db/tables/homepageSections";
import parseHomepageSectionForm, {
  type HomepageSectionFormState,
} from "@/lib/parseHomepageSectionForm";
import requireAdminSession from "@/lib/requireAdminSession";

// New sections go to the bottom of the home page, hidden there until they have content.
const createHomepageSection = async (
  _previousState: HomepageSectionFormState,
  formData: FormData,
): Promise<HomepageSectionFormState> => {
  await requireAdminSession();
  const result = parseHomepageSectionForm(formData);
  if (!result.isValid) {
    return { fieldErrors: result.fieldErrors, isSaved: false };
  }
  const { title, kind } = result.values;
  if (!kind) {
    return {
      fieldErrors: { kind: "Choose what it lists." },
      isSaved: false,
    };
  }

  await getDb()
    .insert(homepageSections)
    .values({
      title,
      kind,
      position: getNextPositionSql(homepageSections, homepageSections.position),
    });
  updateTag("homepage-sections");
  return { fieldErrors: {}, isSaved: true };
};

export default createHomepageSection;
