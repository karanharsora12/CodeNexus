import { db } from "@/lib/db"
import { posts, communities, users } from "@/lib/db/schema"
import { desc, eq, arrayContains } from "drizzle-orm"
import { PostCard } from "@/components/posts/post-card"
import { Flame, Star, Clock, Sparkles } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { formatTimeAgo } from "@/lib/helper"

interface PostFeedProps {
  feed: "home" | "popular" | "explore" | "following"
  sort: string
  title: string
  description: string
  category?: string
}

export async function PostFeed({ feed, sort, title, description, category }: PostFeedProps) {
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

  const formattedPosts = dbPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
  }));

  const getHref = (targetFeed: string) => {
    const route = targetFeed === "home" ? "/" : `/${targetFeed}`
    return `${route}?sort=${sort}`
  }

  const getSortHref = (targetSort: string) => {
    const route = feed === "home" ? "/" : `/${feed}`
    return `${route}?sort=${targetSort}`
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      
      {/* Welcome Banner */}
      <div className="flex flex-col gap-2 pb-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-lg text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Feed Filters */}
      <div className="w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
          
          <div className="flex items-center gap-6 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide text-sm font-medium">
            <Link href={getHref("home")} className={cn("pb-1 whitespace-nowrap transition-colors", feed === "home" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground")}>Home</Link>
            <Link href={getHref("popular")} className={cn("pb-1 whitespace-nowrap transition-colors", feed === "popular" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground")}>Popular</Link>
            <Link href={getHref("explore")} className={cn("pb-1 whitespace-nowrap transition-colors", feed === "explore" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground")}>Explore</Link>
            <Link href={getHref("following")} className={cn("pb-1 whitespace-nowrap transition-colors", feed === "following" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground")}>Following</Link>
          </div>

          <div className="bg-muted/50 rounded-full w-max h-9 flex items-center p-1">
            <Link href={getSortHref("best")} className={cn("rounded-full px-4 py-1 text-xs flex items-center gap-1.5 transition-all", sort === "best" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}>
              <Star className="h-3.5 w-3.5" /> Best
            </Link>
            <Link href={getSortHref("hot")} className={cn("rounded-full px-4 py-1 text-xs flex items-center gap-1.5 transition-all", sort === "hot" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}>
              <Flame className="h-3.5 w-3.5" /> Hot
            </Link>
            <Link href={getSortHref("new")} className={cn("rounded-full px-4 py-1 text-xs flex items-center gap-1.5 transition-all", sort === "new" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}>
              <Clock className="h-3.5 w-3.5" /> New
            </Link>
            <Link href={getSortHref("top")} className={cn("rounded-full px-4 py-1 text-xs flex items-center gap-1.5 transition-all", sort === "top" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}>
              <Sparkles className="h-3.5 w-3.5" /> Top
            </Link>
          </div>
        </div>
      </div>

      {/* Posts Feed */}
      <div className="flex flex-col gap-4 pb-8">
        {formattedPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      
    </div>
  )
}
