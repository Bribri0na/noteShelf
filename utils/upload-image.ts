import { type SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/lib/supabase/database.types";

export const uploadImage = async (
  supabase: SupabaseClient<Database>,
  file: File,
  userId: string,
) => {
  
  const fileExtension = file.name.split(".").pop();
  const filePath = `${userId}/${crypto.randomUUID()}.${fileExtension}`;


  const { error } = await supabase.storage
    .from("images")
    .upload(filePath, file);

  if (error) return null;

  const { data } = supabase.storage.from("images").getPublicUrl(filePath);
  return data.publicUrl;
};
