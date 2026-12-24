"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/browser-client";
import { getComments, CommentsType } from "@/lib/supabase/queries";
import CommentForm from "./CommentForm";
import DeleteCommentButton from "./DeleteCommentButton";

type Props = {
  postId: number;
  postAuthor: string;
  currentUserId: string | null;
  initialComments: CommentsType;
};

export default function Comments({
  postId,
  postAuthor,
  currentUserId,
  initialComments,
}: Props) {
  const { data: comments } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const { data, error } = await getComments(createClient(), postId);
      if (error) throw new Error(error.message);
      return data;
    },
    initialData: initialComments,
  });

  return (
    <section className="comments">
      <h2 className="comments-title">Comments ({comments.length})</h2>

      {currentUserId ? (
        <CommentForm postId={postId} />
      ) : (
        <p className="card-meta">
          <Link href="/auth/login" className="link">
            Log in
          </Link>{" "}
          to join the discussion.
        </p>
      )}

      {comments.length === 0 && (
        <p className="card-meta">No comments yet. Be the first!</p>
      )}

      <ul className="comment-list">
        {comments.map((comment) => {
          const canDelete =
            currentUserId === comment.author || currentUserId === postAuthor;

          return (
            <li key={comment.id} className="comment">
              <div className="comment-header">
                <span className="comment-author">
                  {comment.users?.username ?? "Unknown"}
                </span>
                <span className="card-meta">
                  {new Date(comment.created_at).toLocaleDateString("en-GB")}
                </span>
                {canDelete && (
                  <DeleteCommentButton commentId={comment.id} postId={postId} />
                )}
              </div>
              <p className="comment-content">{comment.content}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
