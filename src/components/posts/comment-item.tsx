"use client"

import { useState } from "react"
import { formatTimeAgo } from "@/lib/helper"
import { ArrowDown, ArrowUp } from "lucide-react"
import { CommentForm } from "./comment-form"

interface CommentData {
  id: string
  content: string
  createdAt: Date
  upvotes: number
  author: string
  parentId: string | null
  children?: CommentData[]
}

interface CommentItemProps {
  comment: CommentData
  postId: string
  depth?: number
}

export function CommentItem({ comment, postId, depth = 0 }: CommentItemProps) {
  const [isReplying, setIsReplying] = useState(false)

  // Max depth to prevent infinitely squished UI
  const maxDepth = 4
  const displayDepth = Math.min(depth, maxDepth)

  return (
    <div className={`mt-4 ${depth > 0 ? "ml-4 sm:ml-8" : ""}`}>
      <div className="flex gap-3 sm:gap-4 group">
        <div className="flex flex-col items-center gap-2">
          <div className="size-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary uppercase">
            {comment.author?.charAt(0) || "U"}
          </div>
          {/* Thread line visual */}
          <div className="w-0.5 h-full bg-border/40 group-hover:bg-border/70 transition-colors min-h-[20px]" />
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
            
            <button 
              onClick={() => setIsReplying(!isReplying)}
              className="ml-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-muted"
            >
              Reply
            </button>
          </div>

          {/* Reply Form */}
          {isReplying && (
            <div className="mt-4 mb-2">
              <CommentForm 
                postId={postId} 
                parentId={comment.id} 
                onSuccess={() => setIsReplying(false)} 
              />
            </div>
          )}
        </div>
      </div>

      {/* Render children recursively */}
      {comment.children && comment.children.length > 0 && (
        <div className="mt-2">
          {comment.children.map(child => (
            <CommentItem 
              key={child.id} 
              comment={child} 
              postId={postId} 
              depth={displayDepth + 1} 
            />
          ))}
        </div>
      )}
    </div>
  )
}
