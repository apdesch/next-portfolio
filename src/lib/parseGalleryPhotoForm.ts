import { z } from "zod";
import getFirstFieldErrors from "@/lib/getFirstFieldErrors";

const galleryPhotoFormSchema = z.object({
  alt: z
    .string({ error: "Describe the photo for screen readers." })
    .trim()
    .min(1, "Describe the photo for screen readers."),
  // A gallery section's ID; the server checks it's a gallery before saving.
  sectionId: z.coerce
    .number({ error: "Choose a gallery." })
    .int("Choose a gallery.")
    .positive("Choose a gallery."),
});

type GalleryPhotoFormValues = z.output<typeof galleryPhotoFormSchema>;

// The image is checked separately (see checkImageFile.ts) but reports errors the same way.
type GalleryPhotoFormErrors = Partial<
  Record<keyof GalleryPhotoFormValues | "image", string>
>;

export type GalleryPhotoFormState = {
  fieldErrors: GalleryPhotoFormErrors;
  isSaved: boolean;
};

type GalleryPhotoFormResult =
  | { isValid: true; values: GalleryPhotoFormValues }
  | { isValid: false; fieldErrors: GalleryPhotoFormErrors };

const parseGalleryPhotoForm = (formData: FormData): GalleryPhotoFormResult => {
  const result = galleryPhotoFormSchema.safeParse({
    alt: formData.get("alt"),
    sectionId: formData.get("sectionId"),
  });
  if (result.success) return { isValid: true, values: result.data };
  return {
    isValid: false,
    fieldErrors: getFirstFieldErrors(z.flattenError(result.error).fieldErrors),
  };
};

export default parseGalleryPhotoForm;
