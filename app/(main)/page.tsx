import { createClient } from "@/lib/supabase/server-client";
import { getHomePosts } from "@/lib/supabase/queries";
import HomePosts from "@/components/HomePosts";

export default async function Home() {
  const supabase = await createClient();
  const { data, error } = await getHomePosts(supabase);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">Latest notes</h1>

      {error && (
        <div role="alert" className="alert alert-error">
          Could not load notes. Please try again.
        </div>
      )}
      {data && <HomePosts posts={data} />}
    </div>
  );
}
