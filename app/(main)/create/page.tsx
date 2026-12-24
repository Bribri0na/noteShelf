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

  return (
    <main className="container">
      <h1>Create a new note</h1>
      <CreatePostForm />
    </main>
  );
}
