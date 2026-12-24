import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server-client";
import { getSinglePost } from "@/lib/supabase/queries";
import EditPostForm from "@/components/EditPostForm";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function EditPostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await getSinglePost(supabase, slug);

  if (!post) {
    notFound();
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user?.id !== post.author) {
    redirect(`/${slug}`);
  }

  return (
    <div>
      <h1 className="mb-4 text-xl font-bold">Edit note</h1>
      <EditPostForm
        postId={post.id}
        username={post.users?.username ?? null}
        initialValues={{
          title: post.title,
          content: post.content,
          image: post.image,
        }}
      />
    </div>
  );
}
