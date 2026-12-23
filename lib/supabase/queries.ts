import { type QueryData, type SupabaseClient } from "@supabase/supabase-js";
import { Database } from "./database.types";

type Client = SupabaseClient<Database>;

export const getHomePosts = (supabase: Client) => {
  return supabase
    .from("posts")
    .select("id, title, slug, created_at, users(username)")
    .order("created_at", { ascending: false });
};

export type HomePostsType = QueryData<ReturnType<typeof getHomePosts>>;

export const getSinglePost = (supabase: Client, slug: string) => {
  return supabase
    .from("posts")
    .select("*, users(username)")
    .eq("slug", slug)
    .single();
};

export const searchPosts = (supabase: Client, searchTerm: string) => {
  return supabase
    .from("posts")
    .select("id, title, slug")
    .ilike("title", `%${searchTerm}%`);
};
