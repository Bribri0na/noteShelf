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
    <div className="search">
      <input
        type="search"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {searchTerm.length > 3 && (
        <div className="search-results">
          {isFetching && <p>Searching...</p>}
          {error && <p className="error">Search failed. Please try again.</p>}
          {data && data.length === 0 && <p>No notes found.</p>}
          {data?.map((post) => (
            <Link
              key={post.id}
              href={`/${post.slug}`}
              className="search-result"
              onClick={() => setSearchTerm("")}
            >
              {post.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
