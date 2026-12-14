"use client";

import { useRouter } from "next/navigation";
import { type FC, useActionState, useLayoutEffect, useState } from "react";
import ButtonLabel from "@/components/admin/ButtonLabel";
import TwoFactorCodeForm from "@/components/admin/TwoFactorCodeForm";
import adminButtonClassName from "@/lib/adminButtonClassName";
import adminInputClassName from "@/lib/adminInputClassName";
import authClient from "@/lib/authClient";

type SignInState = { email: string; errorMessage: string | null };

type SignInStep =
  | { name: "password"; email: string; errorMessage: string | null }
  | { name: "code"; email: string };

type PasswordFormProps = {
  initialState: SignInState;
  showCodeStep: (email: string) => void;
};

const tooManyRequestsStatus = 429;

const getSignInErrorMessage = (status: number): string =>
  status === tooManyRequestsStatus
    ? "Too many attempts. Wait a few minutes and try again."
    : "Wrong email or password.";

const PasswordForm: FC<PasswordFormProps> = ({
  initialState,
  showCodeStep,
}) => {
  const router = useRouter();

  // React resets the form after each submission, so the state carries the email back
  // into the field after a failed attempt.
  const [state, submitSignIn, isPending] = useActionState(
    async (_previousState: SignInState, formData: FormData) => {
      const email = String(formData.get("email"));
      const { data, error } = await authClient.signIn.email({
        email,
        password: String(formData.get("password")),
      });
      if (error) {
        return { email, errorMessage: getSignInErrorMessage(error.status) };
      }
      // The password was right, but an authenticator code is still needed.
      if ("twoFactorRedirect" in data && data.twoFactorRedirect) {
        showCodeStep(email);
        return { email, errorMessage: null };
      }
      router.replace("/admin/projects");
      return { email: "", errorMessage: null };
    },
    initialState,
  );

  return (
    <form action={submitSignIn} className="flex w-full max-w-xs flex-col gap-4">
      <h1 className="mt-0 mb-2 text-xl font-semibold">Sign in</h1>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          defaultValue={state.email}
          className={adminInputClassName}
        />
      </div>
      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={adminInputClassName}
        />
      </div>
      {/* Always rendered and one line tall, so an error doesn't push the button down, and
          screen readers reliably announce a live region that already exists. */}
      <p
        role="alert"
        className="m-0 min-h-5 text-sm text-red-700 dark:text-red-400"
      >
        {state.errorMessage}
      </p>
      <button
        type="submit"
        disabled={isPending}
        className={adminButtonClassName}
      >
        <ButtonLabel
          isBusy={isPending}
          label="Sign in"
          busyLabel="Signing in…"
        />
      </button>
    </form>
  );
};

const initialStep: SignInStep = {
  name: "password",
  email: "",
  errorMessage: null,
};

// Email and password first; then, once two-step sign-in is on, a code from the app.
type SignInFormProps = {
  // The name the authenticator app shows, so the code step can say which entry to use.
  twoFactorIssuer: string;
};

const SignInForm: FC<SignInFormProps> = ({ twoFactorIssuer }) => {
  const [step, setStep] = useState<SignInStep>(initialStep);

  // With Cache Components, Next.js hides this page after signing in instead of removing it,
  // so signing out would bring back the code step with its digits. Start over when hidden.
  useLayoutEffect(() => () => setStep(initialStep), []);

  if (step.name === "code") {
    return (
      <TwoFactorCodeForm
        issuer={twoFactorIssuer}
        restartSignIn={(errorMessage) =>
          setStep({ name: "password", email: step.email, errorMessage })
        }
      />
    );
  }
  return (
    <PasswordForm
      initialState={{ email: step.email, errorMessage: step.errorMessage }}
      showCodeStep={(email) => setStep({ name: "code", email })}
    />
  );
};

export default SignInForm;
