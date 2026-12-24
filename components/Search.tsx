"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { searchPosts } from "@/lib/supabase/queries";
import { createClient } from "@/lib/supabase/browser-client";

export default function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data, error, isFetching } = useQuery({
    queryKey: ["search", searchTerm],
    queryFn: async () => {
      const { data, error } = await searchPosts(createClient(), searchTerm);
      if (error) throw new Error(error.message);
      return data;
    },
    enabled: searchTerm.length > 3,
  });

  return (
    <div className="relative w-full max-w-md">
      <input
        type="search"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input w-full rounded-full"
      />

      {searchTerm.length > 3 && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
          {isFetching && (
            <p className="px-3 py-2 text-sm opacity-60">Searching...</p>
          )}
          {error && (
            <p className="px-3 py-2 text-sm text-error">
              Search failed. Please try again.
            </p>
          )}
          {data && data.length === 0 && (
            <p className="px-3 py-2 text-sm opacity-60">No notes found.</p>
          )}
          {data && data.length > 0 && (
            <ul className="menu w-full p-0">
              {data.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/${post.slug}`}
                    onClick={() => setSearchTerm("")}
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
