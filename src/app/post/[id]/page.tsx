import { db } from "@/lib/db";
import { posts, communities, users, comments, savedPosts, postVotes } from "@/lib/db/schema";
import { eq, sql, and } from "drizzle-orm";
import { PostDetail } from "@/components/posts/post-detail";
import { CommentsSection } from "@/components/posts/comments-section";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth-utils";

interface PostPageProps {
  params: Promise<{
    id: string;
  }>;
}

import { Metadata } from "next";

export async function generateMetadata(
  { params }: PostPageProps,
): Promise<Metadata> {
  const { id } = await params;
  const [dbPost] = await db
    .select({ title: posts.title, excerpt: posts.excerpt })
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);

  if (!dbPost) return { title: "Post Not Found" };

  return {
    title: dbPost.title,
    description: dbPost.excerpt.substring(0, 160),
  };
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

  const user = await getSession();
  let isSaved = false;
  let userVote: "up" | "down" | null = null;
  if (user) {
    const [saved] = await db.select().from(savedPosts).where(and(eq(savedPosts.postId, id), eq(savedPosts.userId, user.id))).limit(1);
    if (saved) isSaved = true;

    const [vote] = await db.select().from(postVotes).where(and(eq(postVotes.postId, id), eq(postVotes.userId, user.id))).limit(1);
    if (vote) {
      userVote = vote.value === 1 ? "up" : vote.value === -1 ? "down" : null;
    }
  }

  // Type transformation for the component
  const post = {
    ...dbPost,
    tags: dbPost.tags || [],
    author: dbPost.author || "Unknown",
    commentCount: count, // override with true count
    isSaved,
    userVote,
  };

  return (
    <div className="mx-auto w-full max-w-3xl pt-2">
      <PostDetail post={post}>
        <CommentsSection postId={post.id} />
      </PostDetail>
    </div>
  );
}
