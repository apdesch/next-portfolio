// Preview deployments copy the production database but have their own BETTER_AUTH_SECRET,
// so they can't decrypt the production authenticator secret. They keep password-only
// sign-in (behind Vercel's preview protection) instead of locking the admin out.
const isTwoFactorAvailable = process.env.VERCEL_ENV !== "preview";

export default isTwoFactorAvailable;
