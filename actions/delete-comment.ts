"use server";

import { createClient } from "@/lib/supabase/server-client";

export const deleteComment = async (commentId: number) => {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to be logged in to delete a comment." };
  }

  // RLS decides who is allowed: the comment author OR the post author
  const { data, error } = await supabase
    .from("comments")
    .delete()
    .eq("id", commentId)
    .select("id");

  if (error) {
    return { error: "Could not delete the comment. Please try again." };
  }

  if (!data || data.length === 0) {
    return { error: "You are not allowed to delete this comment." };
  }

  return { success: true };
};
