import Link from "next/link";
import Search from "./Search";
import UserMenu from "./UserMenu";

type Props = {
  isLoggedIn: boolean;
  username: string | null;
};

export default function Header({ isLoggedIn, username }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b bborder-base-300 bg-base-100/90 backdrop-blur">
      <div className="navbar mx-auto w-full max-w-5xl gap-2 px-4">
        <label
          htmlFor="mobile-drawer"
          aria-label="Open menu"
          className="btn btn-square btn-ghost btn-sm md:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </label>

        <Link
          href="/"
          className="whitespace-nowrap text-lg font-bold md:text-xl"
        >
          NoteShelf
        </Link>

        <div className="flex flex-1 justify-center">
          <Search />
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {isLoggedIn ? (
            <>
              <Link href="/create" className="btn btn-primary btn-sm">
                + New note
              </Link>
              <UserMenu username={username} />
            </>
          ) : (
            <>
              <Link href="/auth/login" className="btn btn-ghost btn-sm">
                Log in
              </Link>
              <Link href="/auth/signup" className="btn btn-primary btn-sm">
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
