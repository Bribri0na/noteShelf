"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deleteComment } from "@/actions/delete-comment";

type Props = {
  commentId: number;
  postId: number;
};

export default function DeleteCommentButton({ commentId, postId }: Props) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const result = await deleteComment(commentId);
      if (result.error) throw new Error(result.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      toast.success("Comment deleted");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleClick = () => {
    if (window.confirm("Delete this comment?")) {
      mutate();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="comment-delete"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
