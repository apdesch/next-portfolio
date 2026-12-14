// Turns off two-step sign-in, for when the authenticator app and the backup codes are both
// lost, or the codes can't be read (BETTER_AUTH_SECRET changed, or a development branch was
// reset from production). Run it yourself with `pnpm admin:disable-2fa`. It needs only the
// database: sign in with the password afterward and set the app up again from Account.
import { neon } from "@neondatabase/serverless";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import authTables from "../src/db/authTables.ts";
import createTerminalPrompt from "./createTerminalPrompt.ts";
import findAdminUser from "./findAdminUser.ts";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is missing.");

const database = drizzle({ client: neon(databaseUrl), casing: "snake_case" });
const { users, twoFactors } = authTables;

const prompt = createTerminalPrompt();
// Better Auth stores emails in lowercase.
const email = (await prompt.ask("Admin email: ")).trim().toLowerCase();
prompt.close();

const user = await findAdminUser(database, email);
if (!user) process.exit(1);

// One batch, so the account is never left asking for codes it has no secret for. The row
// goes even when the setting is already off: setup may have stopped before confirming.
await database.batch([
  database.delete(twoFactors).where(eq(twoFactors.userId, user.id)),
  database
    .update(users)
    .set({ twoFactorEnabled: false })
    .where(eq(users.id, user.id)),
]);
console.log(
  user.isTwoFactorEnabled
    ? `Turned off two-step sign-in for ${email}. Sign in with just the password, then set it up again from Account.`
    : `Two-step sign-in was already off for ${email}.`,
);
