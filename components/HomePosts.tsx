"use client";

import { useQuery } from "@tanstack/react-query";
import { getHomePosts, HomePostsType } from "@/lib/supabase/queries";
import PostCard from "./PostCard";
import { createClient } from "@/lib/supabase/browser-client";

type Props = {
  posts: HomePostsType;
};

export default function HomePosts({ posts }: Props) {
  const { data } = useQuery({
    queryKey: ["home-posts"],
    queryFn: async () => {
      const { data, error } = await getHomePosts(createClient());
      if (error) throw new Error(error.message);
      return data;
    },
    initialData: posts,
  });

  if (data.length === 0) {
    return <p className="opacity-60">No notes yet.</p>;
  }

  return (
    <div className="divide-y divide-base-content/15 overflow-hidden rounded-box border border-base-content/15 bg-base-100">
      {data.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
