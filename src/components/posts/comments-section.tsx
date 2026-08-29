import { db } from "@/lib/db"
import { comments, users, commentVotes } from "@/lib/db/schema"
import { eq, desc, inArray, and } from "drizzle-orm"
import { getSession } from "@/lib/auth-utils"
import { MessageSquare } from "lucide-react"
import { CommentItem } from "./comment-item"

interface CommentsSectionProps {
  postId: string
}

type CommentData = {
  id: string
  content: string
  createdAt: Date
  upvotes: number
  author: string
  parentId: string | null
  userVote?: "up" | "down" | null
  children?: CommentData[]
}

export async function CommentsSection({ postId }: CommentsSectionProps) {
  const dbComments = await db
    .select({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      upvotes: comments.upvotes,
      author: users.name,
      parentId: comments.parentId,
    })
    .from(comments)
    .innerJoin(users, eq(comments.authorId, users.id))
    .where(eq(comments.postId, postId))
    .orderBy(desc(comments.createdAt))

  if (dbComments.length === 0) {
    return (
      <div className="mt-8 flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
        <MessageSquare className="mb-2 size-8 text-muted-foreground/40" />
        <p>No comments yet. Be the first to share your thoughts!</p>
      </div>
    )
  }

  const user = await getSession();
  const userVotes = new Map<string, 1 | -1>();
  if (user) {
    const commentIds = dbComments.map(c => c.id);
    if (commentIds.length > 0) {
      const votes = await db
        .select({ commentId: commentVotes.commentId, value: commentVotes.value })
        .from(commentVotes)
        .where(
          and(
            eq(commentVotes.userId, user.id),
            inArray(commentVotes.commentId, commentIds)
          )
        );
      votes.forEach(v => userVotes.set(v.commentId, v.value as 1 | -1));
    }
  }

  // Build tree
  const commentMap = new Map<string, CommentData>()
  const rootComments: CommentData[] = []

  // Initialize map
  dbComments.forEach(c => {
    const v = userVotes.get(c.id);
    const userVote = v === 1 ? "up" : v === -1 ? "down" : null;
    commentMap.set(c.id, { ...c, author: c.author || "Unknown", children: [], userVote })
  })

  // Build hierarchy
  dbComments.forEach(c => {
    const comment = commentMap.get(c.id)!
    if (comment.parentId && commentMap.has(comment.parentId)) {
      commentMap.get(comment.parentId)!.children!.push(comment)
    } else {
      rootComments.push(comment)
    }
  })

  return (
    <div className="mt-8 space-y-2">
      {rootComments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} postId={postId} />
      ))}
    </div>
  )
}
