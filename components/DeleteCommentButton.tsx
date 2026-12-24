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
      queryClient.invalidateQueries({ queryKey: ["home-posts"] });
      toast.success("Comment deleted");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDelete = () => {
    if (window.confirm("Delete this comment?")) {
      mutate();
    }
  };

  return (
    <div className="dropdown dropdown-end ml-auto">
      <div
        tabIndex={0}
        role="button"
        aria-label="Comment options"
        className="btn btn-circle btn-ghost btn-xs"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM18.75 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
          />
        </svg>
      </div>

      <ul
        tabIndex={0}
        className="menu dropdown-content z-40 mt-1 w-36 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
      >
        <li>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="text-error"
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
        </li>
      </ul>
    </div>
  );
}
