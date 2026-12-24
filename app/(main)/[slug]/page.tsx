import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server-client";
import { getSinglePost, getComments } from "@/lib/supabase/queries";
import PostMenu from "@/components/PostMenu";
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
    <div>
      <article className="post">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">{post.title}</h1>
            <p className="card-meta">
              by {post.users?.username ?? "Unknown"} ·{" "}
              {new Date(post.created_at).toLocaleDateString("en-GB")}
            </p>
          </div>

          {isAuthor && <PostMenu postId={post.id} slug={post.slug} />}
        </div>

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
    </div>
  );
}
