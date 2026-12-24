import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server-client";
import CreatePostForm from "@/components/CreatePostForm";

export default async function CreatePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: profile } = await supabase
    .from("users")
    .select("username")
    .eq("id", user.id)
    .single();

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">New note</h1>
      <CreatePostForm username={profile?.username ?? null} />
    </div>
  );
}
