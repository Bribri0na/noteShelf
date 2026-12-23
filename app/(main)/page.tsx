import { createClient } from "@/lib/supabase/server-client";
import { getHomePosts } from "@/lib/supabase/queries";
import HomePosts from "@/components/HomePosts";

export default async function Home() {
  const supabase = await createClient();
  const { data, error } = await getHomePosts(supabase);

  return (
    <main className="container">
      <h1>Latest notes</h1>
      {error && (
        <p className="error">Could not load notes. Please try again.</p>
      )}
      {data && <HomePosts posts={data} />}
    </main>
  );
}
