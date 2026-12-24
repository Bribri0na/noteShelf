"use client";

import { logOut } from "@/actions/log-out";

export default function UserMenu({ username }: { username: string | null }) {
  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-sm gap-1">
        Hi, {username ?? "there"}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>

      <ul
        tabIndex={0}
        className="menu dropdown-content z-40 mt-2 w-44 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
      >
        <li>
          <button type="button" onClick={() => logOut()} className="text-error">
            Log out
          </button>
        </li>
      </ul>
    </div>
  );
}
