"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server-client";
import { createPostSchema } from "./schemas";
import { slugify } from "@/utils/slugify";
import { uploadImage } from "@/utils/upload-image";
import { MAX_IMAGE_SIZE } from "@/utils/image-schema";


export type CreatePostData = z.infer<typeof createPostSchema> & {
  image?: FormData;
};

export const createPost = async (postData: CreatePostData) => {
  const parsed = createPostSchema.safeParse({
    title: postData.title,
    content: postData.content,
  });
  if (!parsed.success) {
    return { error: "Please check the form and try again." };
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You need to be logged in to create a note." };
  }


  const slug = slugify(parsed.data.title);
  if (!slug) {
    return { error: "The title needs to contain letters or numbers." };
  }

  let imageUrl: string | null = null;
  const imageFile = postData.image?.get("image");

  if (imageFile instanceof File && imageFile.size > 0) {
    if (!imageFile.type.startsWith("image/")) {
      return { error: "Please choose an image file." };
    }
    if (imageFile.size > MAX_IMAGE_SIZE) {
      return { error: "The image must be smaller than 4 MB." };
    }

    imageUrl = await uploadImage(supabase, imageFile, user.id);
    if (!imageUrl) {
      return { error: "Could not upload the image. Please try again." };
    }
  }

  const { error } = await supabase
    .from("posts")
    .insert([{ author: user.id, slug, ...parsed.data, image: imageUrl }]);

  if (error) {
    if (error.code === "23505") {
      return { error: "A note with this title already exists." };
    }
    return { error: "Could not save your note. Please try again." };
  }

  revalidatePath("/");
  return { slug };
};
