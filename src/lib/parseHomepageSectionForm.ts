import { z } from "zod";
import getFirstFieldErrors from "@/lib/getFirstFieldErrors";

const homepageSectionFormSchema = z.object({
  title: z
    .string({ error: "Enter a title." })
    .trim()
    .min(1, "Enter a title.")
    .max(60, "Keep the title under 60 characters."),
  // Only new sections send a kind; the one videos section comes with the site.
  kind: z
    .enum(["projects", "gallery"], { error: "Choose what it lists." })
    .optional(),
});

type HomepageSectionFormValues = z.output<typeof homepageSectionFormSchema>;

type HomepageSectionFormErrors = Partial<
  Record<keyof HomepageSectionFormValues, string>
>;

export type HomepageSectionFormState = {
  fieldErrors: HomepageSectionFormErrors;
  isSaved: boolean;
};

type HomepageSectionFormResult =
  | { isValid: true; values: HomepageSectionFormValues }
  | { isValid: false; fieldErrors: HomepageSectionFormErrors };

// FormData.get returns null for a missing field; the schema treats that as "not sent".
const parseHomepageSectionForm = (
  formData: FormData,
): HomepageSectionFormResult => {
  const result = homepageSectionFormSchema.safeParse({
    title: formData.get("title"),
    kind: formData.get("kind") ?? undefined,
  });
  if (result.success) return { isValid: true, values: result.data };
  return {
    isValid: false,
    fieldErrors: getFirstFieldErrors(z.flattenError(result.error).fieldErrors),
  };
};

export default parseHomepageSectionForm;
