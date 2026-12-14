import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import timestamps from "./timestamps.ts";
import users from "./users.ts";

// Better Auth's two-factor plugin: the authenticator app secret and backup codes, both
// encrypted with BETTER_AUTH_SECRET, so only the environment that wrote them can read them.
// `verified` stays false until the first code from the app is confirmed.
const twoFactors = pgTable("two_factors", {
  id: text().primaryKey(),
  secret: text().notNull(),
  backupCodes: text().notNull(),
  userId: text()
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  verified: boolean().notNull().default(true),
  failedVerificationCount: integer().notNull().default(0),
  lockedUntil: timestamp({ withTimezone: true }),
  ...timestamps,
});

export default twoFactors;
