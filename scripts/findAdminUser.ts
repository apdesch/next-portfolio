// Shared by the admin account scripts: finds the account for a typed email, or prints what
// to type instead and returns null, so the script can close its prompt and exit. Only
// someone with the database credentials can run these scripts, so naming the admin
// account in the message is safe.
import { eq } from "drizzle-orm";
import type { NeonHttpDatabase } from "drizzle-orm/neon-http";
import authTables from "../src/db/authTables.ts";

type AdminUser = { id: string; isTwoFactorEnabled: boolean };

const findAdminUser = async (
  database: NeonHttpDatabase,
  email: string,
): Promise<AdminUser | null> => {
  const { users } = authTables;
  const [user] = await database
    .select({ id: users.id, isTwoFactorEnabled: users.twoFactorEnabled })
    .from(users)
    .where(eq(users.email, email));
  if (user) return user;

  const [adminUser] = await database.select({ email: users.email }).from(users);
  console.error(
    adminUser
      ? `No account uses that email. The admin account is ${adminUser.email}.`
      : "There's no admin account yet. Create one with `pnpm admin:create`.",
  );
  return null;
};

export default findAdminUser;
