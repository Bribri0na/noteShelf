"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logOut } from "@/actions/log-out";

type Props = {
  isLoggedIn: boolean;
  username: string | null;
  children: React.ReactNode;
};

export default function MobileDrawer({
  isLoggedIn,
  username,
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const close = () => setOpen(false);
  const activeClass = (path: string) =>
    pathname === path ? "menu-active" : "";

  const handleLogOut = () => {
    if (window.confirm("Do you want to log out?")) {
      close();
      logOut();
    }
  };

  return (
    <div className="drawer">
      <input
        id="mobile-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={open}
        onChange={(e) => setOpen(e.target.checked)}
      />

      <div className="drawer-content flex min-h-screen flex-col">
        {children}
      </div>

      <div className="drawer-side z-50">
        <label
          htmlFor="mobile-drawer"
          aria-label="Close menu"
          className="drawer-overlay"
        />

        <div className="flex min-h-full w-72 flex-col bg-base-100 p-4">
          <div className="mb-6 px-2">
            <p className="text-xl font-bold">NoteShelf</p>
            {isLoggedIn && (
              <p className="text-sm opacity-60">Hi, {username ?? "there"}</p>
            )}
          </div>

          <ul className="menu w-full gap-1 p-0 text-base">
            <li>
              <Link href="/" onClick={close} className={activeClass("/")}>
                Home
              </Link>
            </li>

            {isLoggedIn ? (
              <li>
                <Link
                  href="/create"
                  onClick={close}
                  className={activeClass("/create")}
                >
                  New note
                </Link>
              </li>
            ) : (
              <>
                <li>
                  <Link href="/auth/login" onClick={close}>
                    Log in
                  </Link>
                </li>
                <li>
                  <Link href="/auth/signup" onClick={close}>
                    Sign up
                  </Link>
                </li>
              </>
            )}
          </ul>

          {isLoggedIn && (
            <button
              type="button"
              onClick={handleLogOut}
              className="btn btn-error btn-outline mt-auto"
            >
              Log out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
