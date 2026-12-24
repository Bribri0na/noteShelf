"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server-client";
import { signUpSchema } from "./schemas";

export const signUp = async (userData: z.infer<typeof signUpSchema>) => {
  const parsed = signUpSchema.safeParse(userData);
  if (!parsed.success) {
    return { error: "Please check the form and try again." };
  }

  const { email, username, password } = parsed.data;
  const supabase = await createClient();

  const { data: existingUser } = await supabase
    .from("users")
    .select("id")
    .eq("username", username)
    .maybeSingle();

  if (existingUser) {
    return { error: "That username is already taken." };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({ email, password });

  if (error) {
    return { error: error.message };
  }

  if (user) {
    const { error: profileError } = await supabase
      .from("users")
      .insert({ id: user.id, username });

    if (profileError) {
      return { error: "Could not save your username. Please try again." };
    }
  }

  revalidatePath("/", "layout");
  redirect("/");
};
