"use client";

import { type FC, useActionState } from "react";
import ButtonLabel from "@/components/admin/ButtonLabel";
import FormField from "@/components/admin/FormField";
import adminButtonClassName from "@/lib/adminButtonClassName";
import adminCardClassName from "@/lib/adminCardClassName";
import adminInputClassName from "@/lib/adminInputClassName";
import type { HomepageSectionFormState } from "@/lib/parseHomepageSectionForm";

type NewHomepageSectionFormProps = {
  createSection: (
    previousState: HomepageSectionFormState,
    formData: FormData,
  ) => Promise<HomepageSectionFormState>;
};

const initialFormState: HomepageSectionFormState = {
  fieldErrors: {},
  isSaved: false,
};

// Uses the form `action` prop on purpose: React clears the fields after each save, ready
// for the next section.
const NewHomepageSectionForm: FC<NewHomepageSectionFormProps> = ({
  createSection,
}) => {
  const [state, submitSection, isPending] = useActionState(
    createSection,
    initialFormState,
  );

  return (
    <form
      action={submitSection}
      noValidate
      className={`${adminCardClassName} mt-6 flex flex-col gap-3 p-6 @xl:flex-row @xl:items-start`}
    >
      <FormField
        name="title"
        label="New section title"
        errorMessage={state.fieldErrors.title}
        className="min-w-0 flex-1"
      >
        <input
          id="title"
          name="title"
          aria-invalid={state.fieldErrors.title ? true : undefined}
          aria-describedby={state.fieldErrors.title ? "title-error" : undefined}
          className={adminInputClassName}
        />
      </FormField>
      <FormField
        name="kind"
        label="Lists"
        errorMessage={state.fieldErrors.kind}
        className="@xl:w-48"
      >
        <select
          id="kind"
          name="kind"
          defaultValue=""
          aria-invalid={state.fieldErrors.kind ? true : undefined}
          aria-describedby={state.fieldErrors.kind ? "kind-error" : undefined}
          className={adminInputClassName}
        >
          <option value="" disabled>
            Choose one
          </option>
          <option value="projects">Projects</option>
          <option value="gallery">Gallery photos</option>
        </select>
      </FormField>
      <button
        type="submit"
        disabled={isPending}
        className={`${adminButtonClassName} @xl:mt-6`}
      >
        <ButtonLabel
          isBusy={isPending}
          label="Add section"
          busyLabel="Adding…"
        />
      </button>
    </form>
  );
};

export default NewHomepageSectionForm;
