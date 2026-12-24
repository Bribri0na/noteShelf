"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server-client";
import { createPostSchema } from "./schemas";
import { slugify } from "@/utils/slugify";
import { uploadImage } from "@/utils/upload-image";

const MAX_IMAGE_SIZE = 4 * 1024 * 1024; 
export type EditPostData = {
  postId: number;
  data: z.infer<typeof createPostSchema>;
  image?: FormData;
};

export const editPost = async ({ postId, data, image }: EditPostData) => {

  const parsed = createPostSchema.safeParse(data);
  if (!parsed.success) {
    return { error: "Please check the form and try again." };
  }

  const supabase = await createClient();

 
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to be logged in to edit a note." };
  }

 
  const { data: post } = await supabase
    .from("posts")
    .select("author, slug, image")
    .eq("id", postId)
    .single();

  if (!post) {
    return { error: "This note does not exist." };
  }

  if (post.author !== user.id) {
    return { error: "You can only edit your own notes." };
  }

 
  const newSlug = slugify(parsed.data.title);
  if (!newSlug) {
    return { error: "The title needs to contain letters or numbers." };
  }


  let imageUrl = post.image;
  const imageFile = image?.get("image");

  if (imageFile instanceof File && imageFile.size > 0) {
    if (!imageFile.type.startsWith("image/")) {
      return { error: "Please choose an image file." };
    }
    if (imageFile.size > MAX_IMAGE_SIZE) {
      return { error: "The image must be smaller than 5 MB." };
    }

    const newImageUrl = await uploadImage(supabase, imageFile, user.id);
    if (!newImageUrl) {
      return { error: "Could not upload the image. Please try again." };
    }
    imageUrl = newImageUrl;
  }


  const { data: updatedPost, error } = await supabase
    .from("posts")
    .update({ ...parsed.data, slug: newSlug, image: imageUrl })
    .eq("id", postId)
    .select("slug")
    .single();

  if (error || !updatedPost) {
    if (error?.code === "23505") {
      return { error: "A note with this title already exists." };
    }
    return { error: "Could not update your note. Please try again." };
  }

 
  revalidatePath("/");
  revalidatePath(`/${post.slug}`);

  return { slug: updatedPost.slug };
};
