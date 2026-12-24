import Link from "next/link";
import Search from "./Search";
import { createClient } from "@/lib/supabase/server-client";
import { logOut } from "@/actions/log-out";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();


  let username: string | null = null;
  if (user) {
    const { data } = await supabase
      .from("users")
      .select("username")
      .eq("id", user.id)
      .single();
    username = data?.username ?? null;
  }

  return (
    <header className="header">
      <Link href="/" className="logo">
        Learning Notes
      </Link>

      <Search />

      <nav className="nav">
        {user ? (
          <>
            <Link href="/create" className="btn">
              New note
            </Link>
            <span className="nav-user">Hi, {username ?? "there"}</span>
            <form action={logOut}>
              <button type="submit" className="btn">
                Log out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="btn">
              Log in
            </Link>
            <Link href="/auth/signup" className="btn btn-primary">
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
