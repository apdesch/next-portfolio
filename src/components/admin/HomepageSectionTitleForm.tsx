"use client";

import {
  type FC,
  type SubmitEvent,
  startTransition,
  useActionState,
} from "react";
import ButtonLabel from "@/components/admin/ButtonLabel";
import adminInputClassName from "@/lib/adminInputClassName";
import type { HomepageSectionFormState } from "@/lib/parseHomepageSectionForm";

type HomepageSectionTitleFormProps = {
  sectionId: number;
  title: string;
  saveTitle: (
    previousState: HomepageSectionFormState,
    formData: FormData,
  ) => Promise<HomepageSectionFormState>;
};

const initialFormState: HomepageSectionFormState = {
  fieldErrors: {},
  isSaved: false,
};

const HomepageSectionTitleForm: FC<HomepageSectionTitleFormProps> = ({
  sectionId,
  title,
  saveTitle,
}) => {
  const [state, submitTitle, isPending] = useActionState(
    saveTitle,
    initialFormState,
  );
  const inputId = `section-title-${sectionId}`;
  const errorId = `${inputId}-error`;

  // Submits without the form `action` prop, so a rejected title stays as typed.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => submitTitle(formData));
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="min-w-0 flex-1">
      <label htmlFor={inputId} className="sr-only">
        Section title
      </label>
      <div className="flex gap-2">
        <input
          id={inputId}
          name="title"
          defaultValue={title}
          aria-invalid={state.fieldErrors.title ? true : undefined}
          aria-describedby={state.fieldErrors.title ? errorId : undefined}
          className={adminInputClassName}
        />
        <button
          type="submit"
          disabled={isPending}
          className="shrink-0 rounded-md border border-admin-dark/15 px-3 text-sm enabled:hover:bg-admin-dark/5 disabled:opacity-60 dark:border-admin-light/15 dark:enabled:hover:bg-admin-light/10"
        >
          <ButtonLabel isBusy={isPending} label="Rename" busyLabel="Saving…" />
        </button>
      </div>
      {state.fieldErrors.title && (
        <p
          id={errorId}
          className="mt-1 mb-0 text-sm text-red-700 dark:text-red-400"
        >
          {state.fieldErrors.title}
        </p>
      )}
    </form>
  );
};

export default HomepageSectionTitleForm;
