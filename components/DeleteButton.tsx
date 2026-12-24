"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { deletePost } from "@/actions/delete-post";

export default function DeleteButton({ postId }: { postId: number }) {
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

  const handleClick = () => {
    if (window.confirm("Delete this note? This cannot be undone.")) {
      mutate();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className="btn btn-danger"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
