"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server-client";

export const deletePost = async (postId: number) => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to be logged in to delete a note." };
  }

  const { data, error } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId)
    .eq("author", user.id)
    .select("id");

  if (error) {
    return { error: "Could not delete the note. Please try again." };
  }

  if (!data || data.length === 0) {
    return { error: "You can only delete your own notes." };
  }

  revalidatePath("/");

  return { success: true };
};
