"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePost } from "@/actions/delete-post";

type Props = {
  postId: number;
  slug: string;
};

export default function PostMenu({ postId, slug }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      const result = await deletePost(postId);
      if (result.error) throw new Error(result.error);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["home-posts"] });
      toast.success("Note deleted");
      router.push("/");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleDelete = () => {
    if (window.confirm("Delete this note? This cannot be undone.")) {
      mutate();
    }
  };

  return (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        aria-label="Note options"
        className="btn btn-circle btn-ghost btn-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="size-6"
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
        className="menu dropdown-content z-40 mt-2 w-40 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg"
      >
        <li>
          <Link href={`/${slug}/edit`}>Edit</Link>
        </li>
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
