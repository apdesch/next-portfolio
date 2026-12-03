import type { FC } from "react";
import FormField from "@/components/admin/FormField";
import type { HomepageSection } from "@/db/tables/homepageSections";
import adminInputClassName from "@/lib/adminInputClassName";

type HomepageSectionFieldProps = {
  sections: Pick<HomepageSection, "id" | "title">[];
  label: string;
  placeholder: string;
  defaultValue?: number;
  errorMessage?: string;
  className?: string;
};

// Picks the home page section a project or photo appears in. Sections are added and
// renamed on the admin Homepage page, so typos can't start a stray section here.
const HomepageSectionField: FC<HomepageSectionFieldProps> = ({
  sections,
  label,
  placeholder,
  defaultValue,
  errorMessage,
  className,
}) => (
  <FormField
    name="sectionId"
    label={label}
    errorMessage={errorMessage}
    className={className}
  >
    <select
      id="sectionId"
      name="sectionId"
      required
      defaultValue={defaultValue ?? ""}
      aria-invalid={errorMessage ? true : undefined}
      aria-describedby={errorMessage ? "sectionId-error" : undefined}
      className={adminInputClassName}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {sections.map((section) => (
        <option key={section.id} value={section.id}>
          {section.title}
        </option>
      ))}
    </select>
  </FormField>
);

export default HomepageSectionField;
