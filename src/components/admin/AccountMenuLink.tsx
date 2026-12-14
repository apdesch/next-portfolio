"use client";

import Link from "next/link";
import type { FC, MouseEvent } from "react";

// The profile menu stays open across client-side navigation, so the link closes it.
const closeMenu = (event: MouseEvent<HTMLAnchorElement>): void => {
  event.currentTarget.closest<HTMLElement>("[popover]")?.hidePopover();
};

const AccountMenuLink: FC = () => (
  <Link
    href="/admin/account"
    onClick={closeMenu}
    className="mt-1 block rounded-md px-3 py-2 hover:bg-admin-dark/5 dark:hover:bg-admin-light/10"
  >
    Account
  </Link>
);

export default AccountMenuLink;
