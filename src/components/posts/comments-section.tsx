import { db } from "@/lib/db"
import { comments, users } from "@/lib/db/schema"
import { eq, desc } from "drizzle-orm"
import { formatTimeAgo } from "@/lib/helper"
import { ArrowDown, ArrowUp, MessageSquare } from "lucide-react"

interface CommentsSectionProps {
  postId: string
}

export async function CommentsSection({ postId }: CommentsSectionProps) {
  const dbComments = await db
    .select({
      id: comments.id,
      content: comments.content,
      createdAt: comments.createdAt,
      upvotes: comments.upvotes,
      author: users.name,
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

  return (
    <div className="mt-8 space-y-6">
      {dbComments.map((comment) => (
        <div key={comment.id} className="flex gap-3 sm:gap-4 group">
          <div className="flex flex-col items-center gap-2">
            <div className="size-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary uppercase">
              {comment.author?.charAt(0) || "U"}
            </div>
            {/* Thread line visual */}
            <div className="w-0.5 h-full bg-border/40 group-hover:bg-border/70 transition-colors" />
          </div>
          
          <div className="flex-1 pb-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <span className="font-semibold text-foreground/90">{comment.author}</span>
              <span aria-hidden>•</span>
              <span>{formatTimeAgo(comment.createdAt)}</span>
            </div>
            
            <div 
              className="text-sm leading-relaxed text-foreground prose prose-sm dark:prose-invert max-w-none [&>p]:mb-2 last:[&>p]:mb-0 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4"
              dangerouslySetInnerHTML={{ __html: comment.content }}
            />
            
            <div className="mt-2 flex items-center gap-1">
              <button aria-label="Upvote comment" className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                <ArrowUp className="size-4" />
              </button>
              <span className="text-xs font-semibold tabular-nums text-foreground/80 min-w-4 text-center">
                {comment.upvotes}
              </span>
              <button aria-label="Downvote comment" className="p-1 rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
                <ArrowDown className="size-4" />
              </button>
              
              <button className="ml-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-muted">
                Reply
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
