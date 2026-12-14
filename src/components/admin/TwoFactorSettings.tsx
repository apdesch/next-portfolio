"use client";

import { useRouter } from "next/navigation";
import { type FC, useActionState, useId, useState } from "react";
import ButtonLabel from "@/components/admin/ButtonLabel";
import CopyButton from "@/components/admin/CopyButton";
import TotpQrCode from "@/components/admin/TotpQrCode";
import adminButtonClassName from "@/lib/adminButtonClassName";
import adminInputClassName from "@/lib/adminInputClassName";
import authClient from "@/lib/authClient";

type TwoFactorSettingsProps = { isEnabled: boolean };

type AuthError = { status: number; code?: string };

type FormState = { errorMessage: string | null };

const initialFormState: FormState = { errorMessage: null };

const tooManyRequestsStatus = 429;

const getErrorMessage = (error: AuthError): string => {
  if (error.status === tooManyRequestsStatus) {
    return "Too many tries. Wait a few seconds.";
  }
  if (error.code === "INVALID_PASSWORD") return "Wrong password.";
  if (error.code === "INVALID_CODE") {
    return "Wrong code. Try the newest one.";
  }
  return "Something went wrong. Try again.";
};

const setupKeyGroupLength = 4;

// Easier to type by hand in groups of four; authenticator apps ignore the spaces.
const formatSetupKey = (setupKey: string): string =>
  (setupKey.match(new RegExp(`.{1,${setupKeyGroupLength}}`, "g")) ?? []).join(
    " ",
  );

const errorClassName = "m-0 min-h-5 text-sm text-red-700 dark:text-red-400";

type InlineFieldFormProps = {
  name: string;
  label: string;
  type: "password" | "text";
  autoComplete: string;
  buttonLabel: string;
  busyLabel: string;
  // Resolves to an error message, or null when it worked.
  submitValue: (value: string) => Promise<string | null>;
};

// One field with its button beside it: the password to turn the setting on or off, or the
// first code from the app.
const InlineFieldForm: FC<InlineFieldFormProps> = ({
  name,
  label,
  type,
  autoComplete,
  buttonLabel,
  busyLabel,
  submitValue,
}) => {
  // Not the name: Next.js keeps the signed-out sign-in page hidden in the document, and
  // its fields are also "password" and "code", so a shared id would tie this label to them.
  const id = useId();
  const [state, submit, isPending] = useActionState(
    async (_previousState: FormState, formData: FormData) => ({
      errorMessage: await submitValue(String(formData.get(name))),
    }),
    initialFormState,
  );

  return (
    <form action={submit} className="flex max-w-sm flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          name={name}
          type={type}
          inputMode={type === "text" ? "numeric" : undefined}
          autoComplete={autoComplete}
          required
          aria-invalid={state.errorMessage ? true : undefined}
          className={`${adminInputClassName} ${type === "text" ? "font-mono" : ""}`}
        />
        <button
          type="submit"
          disabled={isPending}
          className={`${adminButtonClassName} shrink-0`}
        >
          <ButtonLabel
            isBusy={isPending}
            label={buttonLabel}
            busyLabel={busyLabel}
          />
        </button>
      </div>
      <p role="alert" className={errorClassName}>
        {state.errorMessage}
      </p>
    </form>
  );
};

type TwoFactorSetup = {
  totpUri: string;
  // The entry's name in the app, from the link itself, so it matches what the scan shows.
  issuer: string;
  setupKey: string;
  backupCodes: string[];
};

type SetupStepsProps = {
  setup: TwoFactorSetup;
  confirmCode: (code: string) => Promise<string | null>;
  cancelSetup: () => void;
};

const stepHeadingClassName = "m-0 text-sm font-semibold";

// Shown once: the QR code (or key) for the app, the backup codes, then a code to prove the
// app works.
const SetupSteps: FC<SetupStepsProps> = ({
  setup,
  confirmCode,
  cancelSetup,
}) => (
  <ol className="m-0 mt-4 flex list-none flex-col gap-6 p-0">
    <li>
      <h3 className={stepHeadingClassName}>
        1. Add {setup.issuer} to your app
      </h3>
      <p className="mt-1 mb-2 text-sm opacity-70">
        Scan this with your authenticator app.
      </p>
      <TotpQrCode totpUri={setup.totpUri} />
      <p className="mt-3 mb-2 text-sm opacity-70">
        Can&rsquo;t scan? Enter this key instead and name it {setup.issuer}.
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <code className="rounded-md bg-admin-dark/5 px-3 py-2 font-mono text-sm break-all dark:bg-admin-light/10">
          {formatSetupKey(setup.setupKey)}
        </code>
        <CopyButton text={setup.setupKey} label="Copy key" />
      </div>
    </li>
    <li>
      <h3 className={stepHeadingClassName}>2. Save your backup codes</h3>
      <p className="mt-1 mb-2 text-sm opacity-70">
        Keep them somewhere safe, like your password manager. If you lose your
        phone, each one signs you in once. They won&rsquo;t be shown again.
      </p>
      <ul className="m-0 grid max-w-sm list-none grid-cols-2 gap-x-4 gap-y-1 rounded-md bg-admin-dark/5 p-3 font-mono text-sm dark:bg-admin-light/10">
        {setup.backupCodes.map((backupCode) => (
          <li key={backupCode}>{backupCode}</li>
        ))}
      </ul>
      <div className="mt-2">
        <CopyButton
          text={setup.backupCodes.join("\n")}
          label="Copy backup codes"
        />
      </div>
    </li>
    <li>
      <h3 className={`${stepHeadingClassName} mb-2`}>
        3. Enter the code your app shows
      </h3>
      <InlineFieldForm
        name="code"
        label="Code"
        type="text"
        autoComplete="one-time-code"
        buttonLabel="Confirm"
        busyLabel="Confirming…"
        submitValue={confirmCode}
      />
      <button
        type="button"
        onClick={cancelSetup}
        className="text-sm font-medium text-admin-accent hover:underline dark:text-admin-accent-dark"
      >
        Cancel setup
      </button>
    </li>
  </ol>
);

// Turning on takes the password, then a first code from the app; until that code is
// confirmed, sign-in doesn't ask for one. Turning off takes the password again.
const TwoFactorSettings: FC<TwoFactorSettingsProps> = ({ isEnabled }) => {
  const router = useRouter();
  const [setup, setSetup] = useState<TwoFactorSetup | null>(null);

  const startSetup = async (password: string): Promise<string | null> => {
    const { data, error } = await authClient.twoFactor.enable({ password });
    if (error) return getErrorMessage(error);
    if (!("totpURI" in data)) return getErrorMessage({ status: 500 });
    const setupParameters = new URL(data.totpURI).searchParams;
    setSetup({
      totpUri: data.totpURI,
      issuer: setupParameters.get("issuer") ?? "",
      setupKey: setupParameters.get("secret") ?? "",
      backupCodes: data.backupCodes,
    });
    return null;
  };

  const confirmCode = async (code: string): Promise<string | null> => {
    const { error } = await authClient.twoFactor.verifyTotp({
      code: code.replaceAll(/\s/g, ""),
    });
    if (error) return getErrorMessage(error);
    router.refresh();
    return null;
  };

  const turnOff = async (password: string): Promise<string | null> => {
    const { error } = await authClient.twoFactor.disable({ password });
    if (error) return getErrorMessage(error);
    router.refresh();
    return null;
  };

  if (setup) {
    return (
      <SetupSteps
        setup={setup}
        confirmCode={confirmCode}
        cancelSetup={() => setSetup(null)}
      />
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-sm">
        {isEnabled
          ? "Signing in asks for a code from your authenticator app after your password."
          : "Turn it on to also ask for a code from an authenticator app, such as Proton Authenticator, when you sign in."}
      </p>
      <InlineFieldForm
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        buttonLabel={isEnabled ? "Turn off" : "Turn on"}
        busyLabel={isEnabled ? "Turning off…" : "Turning on…"}
        submitValue={isEnabled ? turnOff : startSetup}
      />
    </div>
  );
};

export default TwoFactorSettings;
