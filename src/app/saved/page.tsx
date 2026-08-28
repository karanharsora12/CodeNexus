import { getSession } from "@/lib/auth-utils"
import { Bookmark, Inbox } from "lucide-react"
import { db } from "@/lib/db"
import { posts, communities, users, savedPosts } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { PostCard } from "@/components/posts/post-card"
import { formatTimeAgo } from "@/lib/helper"

export default async function SavedPage() {
  let user = await getSession();

  if (!user) {
    // Fallback to mock user for prototype
    const [mockUser] = await db.select().from(users).limit(1);
    if (!mockUser) {
      return (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <Bookmark className="h-16 w-16 text-muted-foreground/30" />
          <h1 className="text-2xl font-bold">Authentication Required</h1>
          <p className="text-muted-foreground">Please log in to view your saved posts.</p>
        </div>
      );
    }
    user = mockUser;
  }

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
    .orderBy(desc(savedPosts.createdAt))

  const formattedPosts = dbSavedPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: true,
  }))

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Bookmark className="h-8 w-8 text-primary" /> Saved Posts
        </h1>
        <p className="text-lg text-muted-foreground">
          Discussions and resources you've bookmarked for later.
        </p>
      </div>

      {formattedPosts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-4 border rounded-lg border-dashed bg-card/10">
          <Inbox className="h-12 w-12 text-muted-foreground/30" />
          <h3 className="text-xl font-semibold">No saved posts yet</h3>
          <p className="text-muted-foreground max-w-sm">
            When you find a post you want to read later, click the bookmark icon and it will show up here.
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
