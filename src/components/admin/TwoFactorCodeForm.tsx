"use client";

import { useRouter } from "next/navigation";
import { type FC, useActionState, useState } from "react";
import ButtonLabel from "@/components/admin/ButtonLabel";
import CodeDigitsInput from "@/components/admin/CodeDigitsInput";
import adminButtonClassName from "@/lib/adminButtonClassName";
import adminInputClassName from "@/lib/adminInputClassName";
import authClient from "@/lib/authClient";

type TwoFactorCodeFormProps = {
  // The entry's name in the authenticator app.
  issuer: string;
  // Back to the password step, with the reason shown there.
  restartSignIn: (errorMessage: string) => void;
};

// The message remembers which kind of code it was about, so switching kinds hides it.
type CodeState = { errorMessage: string | null; isBackupCode: boolean };

const initialCodeState: CodeState = { errorMessage: null, isBackupCode: false };

const tooManyRequestsStatus = 429;

// The code step lasts 10 minutes and allows 5 wrong codes; after either, Better Auth wants
// the password again.
const restartErrorMessages: Partial<Record<string, string>> = {
  INVALID_TWO_FACTOR_COOKIE: "The code step timed out. Sign in again.",
  TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE: "Too many wrong codes. Sign in again.",
};

// Better Auth answers 429 both for quick retries (3 in 10 seconds) and for its 15-minute
// lockout after 10 wrong codes; only the lockout has its own error code.
const getCodeErrorMessage = (
  error: { status: number; code?: string },
  isBackupCode: boolean,
): string => {
  if (error.code === "ACCOUNT_TEMPORARILY_LOCKED") {
    return "Locked after 10 wrong codes. Wait 15 min.";
  }
  if (error.status === tooManyRequestsStatus) {
    return "Too many tries. Wait a few seconds.";
  }
  return isBackupCode
    ? "Wrong backup code."
    : "Wrong code. Try the newest one.";
};

// The second sign-in step, shown once the password is right.
const TwoFactorCodeForm: FC<TwoFactorCodeFormProps> = ({
  issuer,
  restartSignIn,
}) => {
  const router = useRouter();
  const [isBackupCode, setIsBackupCode] = useState(false);
  // The app code is controlled so the boxes can show it; a wrong one is cleared for a retry.
  const [appCode, setAppCode] = useState("");

  const [state, submitCode, isPending] = useActionState(
    async (_previousState: CodeState, formData: FormData) => {
      // A pasted app code can carry spaces ("123 456"); backup codes keep their hyphen.
      const enteredCode = String(formData.get("code"));
      const code = isBackupCode
        ? enteredCode.replaceAll(/\s/g, "")
        : enteredCode.replaceAll(/\D/g, "").slice(0, 6);
      const { error } = isBackupCode
        ? await authClient.twoFactor.verifyBackupCode({ code })
        : await authClient.twoFactor.verifyTotp({ code });
      if (!error) {
        router.replace("/admin/projects");
        return initialCodeState;
      }
      const restartErrorMessage = restartErrorMessages[error.code ?? ""];
      if (restartErrorMessage) {
        restartSignIn(restartErrorMessage);
        return initialCodeState;
      }
      setAppCode("");
      return {
        errorMessage: getCodeErrorMessage(error, isBackupCode),
        isBackupCode,
      };
    },
    initialCodeState,
  );

  const errorMessage =
    state.isBackupCode === isBackupCode ? state.errorMessage : null;

  return (
    <form action={submitCode} className="flex w-full max-w-xs flex-col gap-4">
      <div className="mb-2">
        <h1 className="m-0 text-xl font-semibold">Enter your code</h1>
        <p className="mt-1 mb-0 text-sm opacity-70">
          {isBackupCode
            ? "Use one of the backup codes you saved. Each works once."
            : `Open your authenticator app and enter the 6‑digit code for ${issuer}.`}
        </p>
      </div>
      {isBackupCode ? (
        <div>
          <label htmlFor="code" className="mb-1 block text-sm font-medium">
            Backup code
          </label>
          <input
            id="code"
            name="code"
            type="text"
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            required
            autoFocus
            className={`${adminInputClassName} font-mono`}
          />
        </div>
      ) : (
        <div>
          {/* The heading and hint above say what goes here; the label is for screen readers. */}
          <label htmlFor="code" className="sr-only">
            Code
          </label>
          <CodeDigitsInput
            id="code"
            name="code"
            value={appCode}
            setValue={setAppCode}
            isInvalid={errorMessage !== null && appCode === ""}
            isReadOnly={isPending}
          />
        </div>
      )}
      <p
        role="alert"
        className="m-0 min-h-5 text-sm text-red-700 dark:text-red-400"
      >
        {errorMessage}
      </p>
      <button
        type="submit"
        disabled={isPending}
        className={adminButtonClassName}
      >
        <ButtonLabel isBusy={isPending} label="Verify" busyLabel="Verifying…" />
      </button>
      <button
        type="button"
        onClick={() => setIsBackupCode(!isBackupCode)}
        className="self-center text-sm font-medium text-admin-accent hover:underline dark:text-admin-accent-dark"
      >
        {isBackupCode
          ? "Use your authenticator app instead"
          : "Use a backup code instead"}
      </button>
    </form>
  );
};

export default TwoFactorCodeForm;
