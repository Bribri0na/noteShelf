"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { commentSchema } from "@/actions/schemas";
import { addComment } from "@/actions/add-comment";
import ErrorMessage from "./ErrorMessage";

type FormValues = z.infer<typeof commentSchema>;

export default function CommentForm({ postId }: { postId: number }) {
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(commentSchema),
  });

  const { mutate, error, isPending } = useMutation({
    mutationFn: async (values: FormValues) => {
      const result = await addComment({ postId, content: values.content });
      if (result.error) throw new Error(result.error);
    },
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      queryClient.invalidateQueries({ queryKey: ["home-posts"] });
      toast.success("Comment posted");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => mutate(values))}
      noValidate
      className="mb-2"
    >
      <div className="flex items-center gap-2 rounded-full bg-base-200 p-1.5 transition focus-within:bg-base-300/70">
        {/* Avatar */}
        <div className="avatar avatar-placeholder shrink-0">
          <div className="w-9 rounded-full bg-base-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5 opacity-60"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </div>
        </div>

        {/* One-line input, no border */}
        <input
          type="text"
          placeholder="Add a comment..."
          aria-label="Add a comment"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:opacity-50"
          {...register("content")}
        />

        <button
          type="submit"
          disabled={isPending}
          aria-label="Post comment"
          className="btn btn-circle btn-primary btn-sm shrink-0"
        >
          {isPending ? (
            <span className="loading loading-spinner loading-xs" />
          ) : (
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
                d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18"
              />
            </svg>
          )}
        </button>
      </div>

      <ErrorMessage message={errors.content?.message ?? error?.message} />
    </form>
  );
}
