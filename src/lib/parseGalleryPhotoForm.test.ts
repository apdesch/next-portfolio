import { describe, expect, it } from "vitest";
import parseGalleryPhotoForm from "@/lib/parseGalleryPhotoForm";

const createFormData = (fields: Record<string, string>): FormData =>
  Object.entries(fields).reduce((formData, [name, value]) => {
    formData.append(name, value);
    return formData;
  }, new FormData());

describe("parseGalleryPhotoForm", () => {
  it("accepts alt text, trimmed, and a gallery's ID", () => {
    expect(
      parseGalleryPhotoForm(
        createFormData({ alt: " Golden Gate at dusk ", sectionId: "3" }),
      ),
    ).toEqual({
      isValid: true,
      values: { alt: "Golden Gate at dusk", sectionId: 3 },
    });
  });

  it("requires both fields", () => {
    const result = parseGalleryPhotoForm(
      createFormData({ alt: " ", sectionId: "" }),
    );
    expect(result.isValid ? null : result.fieldErrors).toEqual({
      alt: "Describe the photo for screen readers.",
      sectionId: "Choose a gallery.",
    });
  });
});
