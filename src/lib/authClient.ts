import { twoFactorClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Browser side of Better Auth. Sign-in goes through it (not a Server Action) because
// Better Auth only rate-limits requests that reach its /api/auth handler. The sign-in
// form handles the code step itself, so twoFactorClient gets no redirect page.
const authClient = createAuthClient({ plugins: [twoFactorClient()] });

export default authClient;
