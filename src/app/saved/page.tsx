import { getSession } from "@/lib/auth-utils";
import { Bookmark, Inbox, Clock } from "lucide-react";
import { db } from "@/lib/db";
import { posts, communities, users, savedPosts } from "@/lib/db/schema";
import { eq, desc, count } from "drizzle-orm";
import { PostCard } from "@/components/posts/post-card";
import { formatTimeAgo } from "@/lib/helper";
import Link from "next/link";

export default async function SavedPage() {
  let user = await getSession();

  const dbSavedPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      excerpt: posts.excerpt,
      tags: posts.tags,
      commentCount: posts.commentCount,
      upvotes: posts.upvotes,
      createdAt: posts.createdAt,
      community: communities.name,
      author: users.name,
    })
    .from(savedPosts)
    .innerJoin(posts, eq(savedPosts.postId, posts.id))
    .innerJoin(communities, eq(posts.communityId, communities.id))
    .innerJoin(users, eq(posts.authorId, users.id))
    .where(eq(savedPosts.userId, user.id))
    .orderBy(desc(savedPosts.createdAt));

  const formattedPosts = dbSavedPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: true,
  }));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Bookmark className="size-5" />
          </span>
          Saved Posts
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Discussions and resources you&apos;ve bookmarked for later.
        </p>
      </section>

      {/* Content */}
      {formattedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-20 text-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <Inbox className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No saved posts yet
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              When you find a post you want to read later, click the bookmark
              icon and it will show up here.
            </p>
          </div>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Browse Feed
          </Link>
        </div>
      ) : (
        <>
          {/* Count */}
          <p className="text-xs text-muted-foreground">
            {formattedPosts.length} saved{" "}
            {formattedPosts.length === 1 ? "post" : "posts"}
          </p>

          {/* Posts */}
          <div className="flex flex-col gap-3 pb-10 sm:gap-4">
            {formattedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
