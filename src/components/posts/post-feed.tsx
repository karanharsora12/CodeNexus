import { db } from "@/lib/db";
import { posts, communities, users, savedPosts } from "@/lib/db/schema";
import { desc, eq, arrayContains, and } from "drizzle-orm";
import { PostCard } from "@/components/posts/post-card";
import { Flame, Star, Clock, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatTimeAgo } from "@/lib/helper";

interface PostFeedProps {
  feed: "home" | "popular" | "explore" | "following";
  sort: string;
  title: string;
  description: string;
  category?: string;
}

export async function PostFeed({
  feed,
  sort,
  title,
  description,
  category,
}: PostFeedProps) {
  let orderClause = desc(posts.createdAt);
  if (sort === "top") orderClause = desc(posts.upvotes);
  if (sort === "hot") orderClause = desc(posts.commentCount); // using commentCount as a proxy for hot

  let query = db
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
    .from(posts)
    .innerJoin(communities, eq(posts.communityId, communities.id))
    .innerJoin(users, eq(posts.authorId, users.id))
    .$dynamic();

  if (category) {
    query = query.where(arrayContains(posts.tags, [category]));
  }

  const dbPosts = await query.orderBy(orderClause);

  const [user] = await db.select().from(users).limit(1);
  const savedPostIds = new Set<string>();
  if (user) {
    const saves = await db.select({ postId: savedPosts.postId }).from(savedPosts).where(eq(savedPosts.userId, user.id));
    saves.forEach(s => savedPostIds.add(s.postId));
  }

  const formattedPosts = dbPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: savedPostIds.has(p.id),
  }));

  const getHref = (targetFeed: string) => {
    const route = targetFeed === "home" ? "/" : `/${targetFeed}`;
    return `${route}?sort=${sort}`;
  };

  const getSortHref = (targetSort: string) => {
    const route = feed === "home" ? "/" : `/${feed}`;
    return `${route}?sort=${targetSort}`;
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Welcome Banner */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </section>

      {/* Feed Filters */}
      <div className="w-full">
        <div className="flex flex-col justify-between gap-4 border-b border-border/60 pb-4 sm:flex-row sm:items-center">
          <div className="scrollbar-hide flex items-center gap-1 overflow-x-auto pb-0.5 text-sm font-medium sm:pb-0">
            <Link
              href={getHref("home")}
              className={cn(
                "whitespace-nowrap border-b-2 px-1 pb-1.5 transition-colors",
                feed === "home"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              Home
            </Link>
            <Link
              href={getHref("popular")}
              className={cn(
                "whitespace-nowrap border-b-2 px-1 pb-1.5 transition-colors",
                feed === "popular"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              Popular
            </Link>
            <Link
              href={getHref("explore")}
              className={cn(
                "whitespace-nowrap border-b-2 px-1 pb-1.5 transition-colors",
                feed === "explore"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              Explore
            </Link>
            <Link
              href={getHref("following")}
              className={cn(
                "whitespace-nowrap border-b-2 px-1 pb-1.5 transition-colors",
                feed === "following"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              Following
            </Link>
          </div>

          <div className="flex h-9 w-max items-center rounded-full bg-muted/50 p-1 ring-1 ring-border/30">
            <Link
              href={getSortHref("best")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-1 text-xs transition-all",
                sort === "best"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Star className="h-3.5 w-3.5" /> Best
            </Link>
            <Link
              href={getSortHref("hot")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-1 text-xs transition-all",
                sort === "hot"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Flame className="h-3.5 w-3.5" /> Hot
            </Link>
            <Link
              href={getSortHref("new")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-1 text-xs transition-all",
                sort === "new"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Clock className="h-3.5 w-3.5" /> New
            </Link>
            <Link
              href={getSortHref("top")}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-1 text-xs transition-all",
                sort === "top"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Sparkles className="h-3.5 w-3.5" /> Top
            </Link>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="flex flex-col gap-3 pb-10 sm:gap-4">
        {formattedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
