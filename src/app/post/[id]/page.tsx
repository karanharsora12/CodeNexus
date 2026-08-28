import { db } from "@/lib/db";
import { posts, communities, users, comments, savedPosts } from "@/lib/db/schema";
import { eq, sql, and } from "drizzle-orm";
import { PostDetail } from "@/components/posts/post-detail";
import { notFound } from "next/navigation";

interface PostPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;

  const [dbPost] = await db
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
    .where(eq(posts.id, id))
    .limit(1);

  if (!dbPost) {
    notFound();
  }

  const [{ count }] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(comments)
    .where(eq(comments.postId, id));

  const [user] = await db.select().from(users).limit(1);
  let isSaved = false;
  if (user) {
    const [saved] = await db.select().from(savedPosts).where(and(eq(savedPosts.postId, id), eq(savedPosts.userId, user.id))).limit(1);
    if (saved) isSaved = true;
  }

  // Type transformation for the component
  const post = {
    ...dbPost,
    tags: dbPost.tags || [],
    author: dbPost.author || "Unknown",
    commentCount: count, // override with true count
    isSaved,
  };

  return (
    <div className="mx-auto w-full max-w-3xl pt-2">
      <PostDetail post={post} />
    </div>
  );
}
