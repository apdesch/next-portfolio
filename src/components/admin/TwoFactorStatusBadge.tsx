import type { FC } from "react";

type TwoFactorStatusBadgeProps = { isEnabled: boolean };

// On uses the amber accent, like the Files page's Resume badge; Off stays neutral.
const TwoFactorStatusBadge: FC<TwoFactorStatusBadgeProps> = ({ isEnabled }) => (
  <span
    className={`rounded-sm px-1.5 text-xs font-semibold tracking-wide uppercase ${
      isEnabled
        ? "bg-admin-accent text-white dark:bg-admin-accent-dark dark:text-admin-dark"
        : "bg-admin-dark/10 text-admin-dark/70 dark:bg-admin-light/10 dark:text-admin-light/70"
    }`}
  >
    {isEnabled ? "On" : "Off"}
  </span>
);

export default TwoFactorStatusBadge;
