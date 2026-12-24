"use client";

import { z } from "zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createPostSchema } from "@/actions/schemas";
import { createPost, CreatePostData } from "@/actions/create-post";
import ErrorMessage from "./ErrorMessage";
import { imageSchema } from "@/utils/image-schema";

const formSchema = createPostSchema.extend({
  image: imageSchema,
});

type FormValues = z.infer<typeof formSchema>;

export default function CreatePostForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const { mutate, error, isPending } = useMutation({
    mutationFn: async (data: CreatePostData) => {
      const result = await createPost(data);
      if (result.error) throw new Error(result.error);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["home-posts"] });
      toast.success("Note published!");
      router.push("/");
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

    mutate({ title: values.title, content: values.content, image: imageForm });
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

      <label className="form-field">
        Image (optional)
        <input type="file" accept="image/*" {...register("image")} />
        <ErrorMessage message={errors.image?.message as string | undefined} />
      </label>

      <ErrorMessage message={error?.message} />

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "Publishing..." : "Publish note"}
      </button>
    </form>
  );
}
