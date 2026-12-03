import { describe, expect, it } from "vitest";
import parseHomepageSectionForm from "@/lib/parseHomepageSectionForm";

const createFormData = (fields: Record<string, string>): FormData =>
  Object.entries(fields).reduce((formData, [name, value]) => {
    formData.append(name, value);
    return formData;
  }, new FormData());

describe("parseHomepageSectionForm", () => {
  it("accepts a trimmed title and a kind for a new section", () => {
    expect(
      parseHomepageSectionForm(
        createFormData({ title: " Side Projects ", kind: "projects" }),
      ),
    ).toEqual({
      isValid: true,
      values: { title: "Side Projects", kind: "projects" },
    });
  });

  it("accepts a title alone, as a rename sends", () => {
    expect(
      parseHomepageSectionForm(createFormData({ title: "Experience" })),
    ).toEqual({ isValid: true, values: { title: "Experience" } });
  });

  it("requires a title and refuses a second videos section", () => {
    const result = parseHomepageSectionForm(
      createFormData({ title: " ", kind: "videos" }),
    );
    expect(result.isValid ? null : result.fieldErrors).toEqual({
      title: "Enter a title.",
      kind: "Choose what it lists.",
    });
  });

  it("rejects a title over 60 characters", () => {
    expect(
      parseHomepageSectionForm(createFormData({ title: "A".repeat(61) })),
    ).toMatchObject({
      isValid: false,
      fieldErrors: { title: "Keep the title under 60 characters." },
    });
  });
});
