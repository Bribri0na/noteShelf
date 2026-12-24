import Link from "next/link";
import { HomePostsType } from "@/lib/supabase/queries";

type Props = {
  post: HomePostsType[number];
};

export default function PostCard({ post }: Props) {
  return (
    <article className="card">
      <Link href={`/${post.slug}`}>
        {post.image && (
          <img src={post.image} alt={post.title} className="card-image" />
        )}
        <h2 className="card-title">{post.title}</h2>
      </Link>
      <p className="card-meta">
        by {post.users?.username ?? "Unknown"} ·{" "}
        {new Date(post.created_at).toLocaleDateString("en-GB")}
      </p>
    </article>
  );
}
