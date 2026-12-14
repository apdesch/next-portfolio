import type { Metadata } from "next";
import { type FC, Suspense } from "react";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import TwoFactorSettings from "@/components/admin/TwoFactorSettings";
import TwoFactorStatusBadge from "@/components/admin/TwoFactorStatusBadge";
import getAdminAccount from "@/db/admin/getAdminAccount";
import adminCardClassName from "@/lib/adminCardClassName";
import isTwoFactorAvailable from "@/lib/isTwoFactorAvailable";

const AdminAccountContent: FC = async () => {
  const account = await getAdminAccount();

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6">
        <h1 className="m-0 text-2xl font-semibold">Account</h1>
        <p className="m-0 text-sm opacity-70">{account.email}</p>
      </div>
      <section className={`${adminCardClassName} max-w-2xl p-6`}>
        <div className="mb-2 flex items-center gap-2">
          <h2 className="m-0 text-base font-semibold">Two-step sign-in</h2>
          {/* Hidden on previews, where the stored setting isn't the one in use. */}
          {isTwoFactorAvailable && (
            <TwoFactorStatusBadge isEnabled={account.isTwoFactorEnabled} />
          )}
        </div>
        {isTwoFactorAvailable ? (
          // Keyed so turning it on or off starts the settings fresh.
          <TwoFactorSettings
            key={String(account.isTwoFactorEnabled)}
            isEnabled={account.isTwoFactorEnabled}
          />
        ) : (
          <p className="m-0 text-sm">
            Not available on preview deployments, which sign in with just the
            password. Change it on the live site.
          </p>
        )}
      </section>
    </div>
  );
};

// Its own Suspense boundary, like every admin page (see AdminPageLoading.tsx).
const AdminAccountPage: FC = () => (
  <Suspense fallback={<AdminPageLoading />}>
    <AdminAccountContent />
  </Suspense>
);

export const metadata: Metadata = { title: "Account" };

export default AdminAccountPage;
