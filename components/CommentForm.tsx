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
      toast.success("Comment posted");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <form
      onSubmit={handleSubmit((values) => mutate(values))}
      className="form comment-form"
      noValidate
    >
      <label className="form-field">
        Add a comment
        <textarea rows={3} {...register("content")} />
        <ErrorMessage message={errors.content?.message} />
      </label>

      <ErrorMessage message={error?.message} />

      <button type="submit" className="btn btn-primary" disabled={isPending}>
        {isPending ? "Posting..." : "Post comment"}
      </button>
    </form>
  );
}
