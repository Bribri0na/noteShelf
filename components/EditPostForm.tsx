"use client";

import { useEffect, useMemo } from "react";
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
  username: string | null;
  initialValues: Pick<Tables<"posts">, "title" | "content" | "image">;
};

export default function EditPostForm({
  postId,
  username,
  initialValues,
}: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    watch,
    resetField,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialValues.title,
      content: initialValues.content,
    },
  });

  // New image preview (if the user picks a new file)
  const file: File | undefined = watch("image")?.[0];
  const preview = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file],
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  // Show the new image if there is one, otherwise the current image
  const shownImage = preview ?? initialValues.image;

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
    const imageFile = values.image?.[0];

    if (imageFile) {
      imageForm = new FormData();
      imageForm.append("image", imageFile);
    }

    mutate({
      postId,
      data: { title: values.title, content: values.content },
      image: imageForm,
    });
  };

  const name = username ?? "You";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-box border border-base-300 bg-base-100 shadow-sm"
    >
      <div className="flex items-start gap-3 p-4 sm:p-5">
        <div className="avatar avatar-placeholder shrink-0">
          <div className="w-10 rounded-full bg-primary text-primary-content">
            <span className="font-semibold uppercase">{name.charAt(0)}</span>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{name}</p>

          <input
            type="text"
            placeholder="Title"
            aria-label="Title"
            autoComplete="off"
            className="mt-1 w-full bg-transparent text-lg font-semibold outline-none placeholder:opacity-40"
            {...register("title")}
          />
          <ErrorMessage message={errors.title?.message} />

          <textarea
            placeholder="What's new?"
            aria-label="Content"
            className="field-sizing-content mt-1 min-h-24 w-full resize-none bg-transparent outline-none placeholder:opacity-40"
            {...register("content")}
          />
          <ErrorMessage message={errors.content?.message} />

          {shownImage && (
            <div className="relative mt-3">
              <img
                src={shownImage}
                alt="Note image"
                className="max-h-[420px] w-full rounded-box object-cover"
              />
              {preview && (
                <button
                  type="button"
                  onClick={() => resetField("image")}
                  aria-label="Undo new image"
                  className="btn btn-circle btn-sm absolute right-2 top-2 border-none bg-base-100/80"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="size-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}

          <div className="mt-3 flex items-center gap-2">
            <label
              htmlFor="edit-image"
              aria-label={initialValues.image ? "Change image" : "Add image"}
              className="btn btn-circle btn-ghost btn-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
            </label>
            {initialValues.image && !preview && (
              <span className="text-xs opacity-50">Change image</span>
            )}
            <input
              id="edit-image"
              type="file"
              accept="image/*"
              className="hidden"
              {...register("image")}
            />
          </div>
          <ErrorMessage message={errors.image?.message as string | undefined} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-base-300 px-4 py-3 sm:px-5">
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-ghost btn-sm"
        >
          Cancel
        </button>
        <div className="flex items-center gap-3">
          <ErrorMessage message={error?.message} />
          <button
            type="submit"
            disabled={isPending}
            className="btn btn-primary btn-sm rounded-full px-5"
          >
            {isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </form>
  );
}
