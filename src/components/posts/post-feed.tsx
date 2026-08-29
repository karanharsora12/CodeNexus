import { db } from "@/lib/db";
import { posts, communities, users, savedPosts, postVotes } from "@/lib/db/schema";
import { desc, eq, arrayContains } from "drizzle-orm";
import { PostCard } from "@/components/posts/post-card";
import {
  Flame,
  Star,
  Clock,
  Sparkles,
  Home,
  TrendingUp,
  Compass,
  Users,
  PenSquare,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatTimeAgo } from "@/lib/helper";
import { getSession } from "@/lib/auth-utils";
import { Button } from "@/components/ui/button";

interface PostFeedProps {
  feed: "home" | "popular" | "explore" | "following";
  sort: string;
  title: string;
  description: string;
  category?: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}


const sortOptions = [
  { id: "best", label: "Best", icon: Star },
  { id: "hot", label: "Hot", icon: Flame },
  { id: "new", label: "New", icon: Clock },
  { id: "top", label: "Top", icon: Sparkles },
] as const;

export async function PostFeed({
  feed,
  sort,
  title,
  description,
  category,
}: PostFeedProps) {
  let orderClause = desc(posts.createdAt);
  if (sort === "top") orderClause = desc(posts.upvotes);
  if (sort === "hot") orderClause = desc(posts.commentCount);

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

  const user = await getSession();
  const savedPostIds = new Set<string>();
  const userVotes = new Map<string, 1 | -1>();
  if (user) {
    const saves = await db
      .select({ postId: savedPosts.postId })
      .from(savedPosts)
      .where(eq(savedPosts.userId, user.id));
    saves.forEach((s) => savedPostIds.add(s.postId));

    const votes = await db
      .select({ postId: postVotes.postId, value: postVotes.value })
      .from(postVotes)
      .where(eq(postVotes.userId, user.id));
    votes.forEach((v) => userVotes.set(v.postId, v.value as 1 | -1));
  }

  const formattedPosts = dbPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: savedPostIds.has(p.id),
    userVote: (userVotes.get(p.id) === 1 ? "up" : userVotes.get(p.id) === -1 ? "down" : null) as "up" | "down" | null,
  }));

  const getHref = (targetFeed: string) => {
    const route = targetFeed === "home" ? "/" : `/${targetFeed}`;
    return `${route}?sort=${sort}`;
  };

  const getSortHref = (targetSort: string) => {
    const route = feed === "home" ? "/" : `/${feed}`;
    return `${route}?sort=${targetSort}`;
  };

  const isHome = feed === "home";
  const displayTitle = isHome ? `${getGreeting()}, developer.` : title;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
      {/* Header */}
      <section className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {displayTitle}
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      </section>

      {/* Create Post CTA - only on home */}
      {isHome && user && (
        <Link
          href="/post/new"
          className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3 transition-colors hover:border-border hover:bg-muted/30"
        >
          <span className="grid size-9 place-items-center rounded-full bg-muted text-muted-foreground">
            <PenSquare className="size-4" />
          </span>
          <span className="text-sm text-muted-foreground">
            Create a post...
          </span>
        </Link>
      )}

      {/* Feed Tabs + Sort */}
      <section className="flex flex-col gap-3">
        {/* Sort Pills */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Sort by</span>
          <div className="flex gap-1">
            {sortOptions.map((option) => {
              const Icon = option.icon;
              const isActive = sort === option.id;
              return (
                <Link
                  key={option.id}
                  href={getSortHref(option.id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  <Icon className="size-3.5" />
                  {option.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Posts */}
      {formattedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <PenSquare className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No posts yet
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Be the first to share something with the community.
            </p>
          </div>
          {user && (
            <Link
              href="/post/new"
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <PenSquare className="size-4" />
              Create Post
            </Link>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 pb-10 sm:gap-4">
          {formattedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
