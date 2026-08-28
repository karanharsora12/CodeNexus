import { db } from "@/lib/db"
import { comments, users } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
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

  // Build tree
  const commentMap = new Map<string, CommentData>()
  const rootComments: CommentData[] = []

  // Initialize map
  dbComments.forEach(c => {
    commentMap.set(c.id, { ...c, author: c.author || "Unknown", children: [] })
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
