import { getSession } from "@/lib/auth-utils"
import { History, FileText } from "lucide-react"
import { db } from "@/lib/db"
import { posts, communities, users, history, savedPosts } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { PostCard } from "@/components/posts/post-card"
import { formatTimeAgo } from "@/lib/helper"

export default async function HistoryPage() {
  let user = await getSession();

  if (!user) {
    // Fallback to mock user for prototype
    const [mockUser] = await db.select().from(users).limit(1);
    if (!mockUser) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <History className="h-16 w-16 text-muted-foreground/30" />
          <h1 className="text-2xl font-bold">Authentication Required</h1>
          <p className="text-muted-foreground">Please log in to view your browsing history.</p>
        </div>
      );
    }
    user = mockUser;
  }

  // Get saved post IDs for this user
  const savedPostIds = new Set<string>();
  const saves = await db.select({ postId: savedPosts.postId }).from(savedPosts).where(eq(savedPosts.userId, user.id));
  saves.forEach(s => savedPostIds.add(s.postId));

  const dbHistoryPosts = await db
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
    .from(history)
    .innerJoin(posts, eq(history.postId, posts.id))
    .innerJoin(communities, eq(posts.communityId, communities.id))
    .innerJoin(users, eq(posts.authorId, users.id))
    .where(eq(history.userId, user.id))
    .orderBy(desc(history.viewedAt))
    .limit(50) // limit history to last 50 viewed

  const formattedPosts = dbHistoryPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: savedPostIds.has(p.id),
  }))

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <History className="h-8 w-8 text-primary" /> Browsing History
        </h1>
        <p className="text-lg text-muted-foreground">
          Posts and communities you've recently viewed.
        </p>
      </div>

      {formattedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-4 border rounded-lg border-dashed bg-card/10">
          <FileText className="h-12 w-12 text-muted-foreground/30" />
          <h3 className="text-xl font-semibold">Your history is empty</h3>
          <p className="text-muted-foreground max-w-sm">
            You haven't viewed any discussions recently. Go explore the feed to fill this up!
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 pb-10 sm:gap-4">
          {formattedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
