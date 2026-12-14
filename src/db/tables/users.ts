import { boolean, pgTable, text } from "drizzle-orm/pg-core";
import timestamps from "./timestamps.ts";

// Better Auth's user table. The admin account is the only row (sign-up is disabled).
// Better Auth creates the text IDs itself.
const users = pgTable("users", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  emailVerified: boolean().notNull().default(false),
  image: text(),
  // Set by Better Auth's two-factor plugin once an authenticator app is confirmed.
  twoFactorEnabled: boolean().notNull().default(false),
  ...timestamps,
});

export default users;
