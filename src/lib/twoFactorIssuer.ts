// The account name authenticator apps show. Set up anywhere but production (in practice,
// locally against the development database), the entry gets its own name: its secret
// differs from production's, so two entries both called "apdesch.com" would be mixed up.
// Read on the server only; the browser can't see VERCEL_ENV.
const twoFactorIssuer =
  process.env.VERCEL_ENV === "production" ? "apdesch.com" : "apdesch.com (dev)";

export default twoFactorIssuer;
