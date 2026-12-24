"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server-client";
import { logInSchema } from "./schemas";

export const logIn = async (userData: z.infer<typeof logInSchema>) => {
  // Check the data again on the server
  const parsed = logInSchema.safeParse(userData);
  if (!parsed.success) {
    return { error: "Please check your email and password." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: "Wrong email or password." };
  }

  revalidatePath("/", "layout");
  redirect("/");
};
