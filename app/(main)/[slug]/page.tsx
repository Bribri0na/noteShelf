import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server-client";
import { getSinglePost } from "@/lib/supabase/queries";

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

  return (
    <main className="container">
      <article className="post">
        <h1>{post.title}</h1>
        <p className="card-meta">
          by {post.users?.username ?? "Unknown"} ·{" "}
          {new Date(post.created_at).toLocaleDateString("en-GB")}
        </p>
        {post.image && (
          <img src={post.image} alt={post.title} className="post-image" />
        )}
        <p className="post-content">{post.content}</p>
      </article>
    </main>
  );
}
