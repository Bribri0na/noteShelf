"use server";

import { createClient } from "@/lib/supabase/server-client";
import { commentSchema } from "./schemas";
import { revalidatePath } from "next/cache";

export const addComment = async ({
  postId,
  content,
}: {
  postId: number;
  content: string;
}) => {
  const parsed = commentSchema.safeParse({ content });
  if (!parsed.success) {
    return { error: "Please write a comment." };
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to be logged in to comment." };
  }

  const { error } = await supabase.from("comments").insert({
    content: parsed.data.content,
    author: user.id,
    post_id: postId,
  });

  if (error) {
    return { error: "Could not post your comment. Please try again." };
  }
  revalidatePath("/");

  return { success: true };
};
