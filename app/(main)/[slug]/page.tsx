import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server-client";
import { getSinglePost } from "@/lib/supabase/queries";
import DeleteButton from "@/components/DeleteButton";
import Link from "next/link";
import { getComments } from "@/lib/supabase/queries";
import Comments from "@/components/Comments";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post, error } = await getSinglePost(supabase, slug);

  if (error || !post) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthor = user?.id === post.author;
  const { data: comments } = await getComments(supabase, post.id);

  return (
    <main className="container narrow">
      <article className="post">
        <h1>{post.title}</h1>
        <p className="card-meta">
          by {post.users?.username ?? "Unknown"} ·{" "}
          {new Date(post.created_at).toLocaleDateString("en-GB")}
        </p>

        {isAuthor && (
          <div className="post-actions">
            <Link href={`/${post.slug}/edit`} className="btn">
              Edit
            </Link>
            <DeleteButton postId={post.id} />
          </div>
        )}

        {post.image && (
          <img src={post.image} alt={post.title} className="post-image" />
        )}
        <p className="post-content">{post.content}</p>
      </article>
      <Comments
        postId={post.id}
        postAuthor={post.author}
        currentUserId={user?.id ?? null}
        initialComments={comments ?? []}
      />
    </main>
  );
}
