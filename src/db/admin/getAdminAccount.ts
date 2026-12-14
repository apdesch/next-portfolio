import "server-only";
import { eq } from "drizzle-orm";
import getDb from "@/db/getDb";
import users from "@/db/tables/users";
import requireAdminSession from "@/lib/requireAdminSession";

type AdminAccount = { email: string; isTwoFactorEnabled: boolean };

// Read from the table rather than the session, which only carries two-factor fields when
// the plugin is loaded (it isn't on previews).
const getAdminAccount = async (): Promise<AdminAccount> => {
  const session = await requireAdminSession();
  const [account] = await getDb()
    .select({ email: users.email, isTwoFactorEnabled: users.twoFactorEnabled })
    .from(users)
    .where(eq(users.id, session.user.id));
  return account;
};

export default getAdminAccount;
