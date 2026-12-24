import Header from "@/components/Header";
import MobileDrawer from "@/components/MobileDrawer";
import { createClient } from "@/lib/supabase/server-client";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

  const isLoggedIn = !!user;

  return (
    <MobileDrawer isLoggedIn={isLoggedIn} username={username}>
      <Header isLoggedIn={isLoggedIn} username={username} />
      <main className="mx-auto w-full max-w-3xl px-4 py-6 md:py-10">
        {children}
      </main>
    </MobileDrawer>
  );
}
