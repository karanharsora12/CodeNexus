import { db } from "@/lib/db";
import { communities, posts } from "@/lib/db/schema";
import { desc, or, eq, ilike } from "drizzle-orm";
import { CommunityCard } from "@/components/communities/community-card";
import { PostCard } from "@/components/posts/post-card";
import { formatMemberCount } from "@/lib/helper";
import { getSession } from "@/lib/auth-utils";
import { Search, Hash, MessageSquare } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search - DevNexus",
  description: "Search for communities and posts on DevNexus.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const session = await getSession();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";

  let searchCommunities: any[] = [];
  let searchPosts: any[] = [];

  if (q.trim()) {
    // 1. Search Communities
    const dbCommunities = await db
      .select()
      .from(communities)
      .where(
        or(
          ilike(communities.name, `%${q}%`),
          ilike(communities.description, `%${q}%`)
        )
      )
      .orderBy(desc(communities.memberCount))
      .limit(6);

    searchCommunities = dbCommunities.map((c) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      memberCount: formatMemberCount(c.memberCount),
      icon: c.icon,
      isJoined: false, // We skip joining status in quick global search for performance, or we can fetch it if needed
    }));

    // 2. Search Posts
    const dbPosts = await db
      .select({
        id: posts.id,
        title: posts.title,
        excerpt: posts.excerpt,
        createdAt: posts.createdAt,
        communityName: communities.name,
      })
      .from(posts)
      .innerJoin(communities, eq(posts.communityId, communities.id))
      .where(
        or(
          ilike(posts.title, `%${q}%`),
          ilike(posts.excerpt, `%${q}%`)
        )
      )
      .orderBy(desc(posts.createdAt))
      .limit(10);

    searchPosts = dbPosts.map((p) => ({
      id: p.id,
      title: p.title,
      excerpt: p.excerpt,
      community: p.communityName,
      author: "Unknown",
      tags: [],
      upvotes: 0,
      commentCount: 0,
      createdAt: p.createdAt,
      timeAgo: "Recently", // Simplification for search results
      isSaved: false,
      userVote: null,
    }));
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Search className="size-5" />
          </span>
          Search Results
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {q ? `Showing results for "${q}"` : "Enter a search query in the header to find communities and posts."}
        </p>
      </section>

      {q && searchCommunities.length === 0 && searchPosts.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4 mt-8">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <Search className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No results found
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              We couldn&apos;t find anything matching &quot;{q}&quot;. Try adjusting your search term.
            </p>
          </div>
        </div>
      )}

      {/* Communities Section */}
      {searchCommunities.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Hash className="size-4 text-primary" />
            <h2 className="text-lg font-semibold">Communities</h2>
            <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {searchCommunities.length}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {searchCommunities.map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        </section>
      )}

      {/* Posts Section */}
      {searchPosts.length > 0 && (
        <section className="flex flex-col gap-4 mt-4">
          <div className="flex items-center gap-2">
            <MessageSquare className="size-4 text-primary" />
            <h2 className="text-lg font-semibold">Posts</h2>
            <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {searchPosts.length}
            </span>
          </div>
          <div className="flex flex-col divide-y divide-border/40">
            {searchPosts.map((post) => (
              <div key={post.id} className="py-4">
                 <PostCard post={post as any} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
