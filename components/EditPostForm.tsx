"use client";

import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createPostSchema } from "@/actions/schemas";
import { editPost, EditPostData } from "@/actions/edit-post";
import { Tables } from "@/lib/supabase/database.types";
import { imageSchema } from "@/utils/image-schema";
import ErrorMessage from "./ErrorMessage";

const formSchema = createPostSchema.extend({
  image: imageSchema,
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  postId: number;
  initialValues: Pick<Tables<"posts">, "title" | "content" | "image">;
};

export default function EditPostForm({ postId, initialValues }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialValues.title,
      content: initialValues.content,
    
    },
  });

  const { mutate, error, isPending } = useMutation({
    mutationFn: async (data: EditPostData) => {
      const result = await editPost(data);
      if (result.error) throw new Error(result.error);
      return result;
    },
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ["home-posts"] });
      toast.success("Note updated!");
      router.push(`/${result.slug}`);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onSubmit = (values: FormValues) => {
    
    let imageForm: FormData | undefined = undefined;
    const file = values.image?.[0];

    if (file) {
      imageForm = new FormData();
      imageForm.append("image", file);
    }

    mutate({
      postId,
      data: { title: values.title, content: values.content },
      image: imageForm,
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
      <label className="form-field">
        Title
        <input type="text" {...register("title")} />
        <ErrorMessage message={errors.title?.message} />
      </label>

      <label className="form-field">
        Content
        <textarea rows={10} {...register("content")} />
        <ErrorMessage message={errors.content?.message} />
      </label>

      {initialValues.image && (
        <div className="form-field">
          Current image
          <img
            src={initialValues.image}
            alt="Current image"
            className="current-image"
          />
        </div>
      )}

      <label className="form-field">
        {initialValues.image
          ? "Change image (optional)"
          : "Add image (optional)"}
        <input type="file" accept="image/*" {...register("image")} />
        <ErrorMessage message={errors.image?.message as string | undefined} />
      </label>

      <ErrorMessage message={error?.message} />

      <div className="post-actions">
        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? "Saving..." : "Save changes"}
        </button>
        <button type="button" className="btn" onClick={() => router.back()}>
          Cancel
        </button>
      </div>
    </form>
  );
}
