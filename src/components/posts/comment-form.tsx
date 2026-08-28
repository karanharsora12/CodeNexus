"use client"

import * as React from "react"
import { addComment } from "@/lib/actions/comments"
import { Button } from "@/components/ui/button"
import { SendHorizontal } from "lucide-react"
import { RichTextEditor } from "@/components/ui/rich-text-editor"

interface CommentFormProps {
  postId: string
  parentId?: string
  onSuccess?: () => void
}

export function CommentForm({ postId, parentId, onSuccess }: CommentFormProps) {
  const [isPending, startTransition] = React.useTransition()
  const [content, setContent] = React.useState("")

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Tiptap returns <p></p> when empty, so we check raw text roughly or just empty strings
    if (!content.trim() || content === "<p></p>") return

    startTransition(async () => {
      const result = await addComment(postId, content, parentId)
      if (result.error) {
        console.error(result.error)
      } else {
        setContent("")
        if (onSuccess) onSuccess()
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-4">
      {/* Placeholder Avatar */}
      <div className="size-8 shrink-0 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
        U
      </div>
      
      <div className="flex-1 flex flex-col items-end gap-2">
        <RichTextEditor 
          content={content} 
          onChange={setContent} 
          disabled={isPending} 
        />
        <Button 
          type="submit" 
          disabled={isPending || !content.trim() || content === "<p></p>"}
          size="sm"
          className="rounded-full gap-1.5"
        >
          {isPending ? "Posting..." : "Comment"}
          {!isPending && <SendHorizontal className="size-3.5" />}
        </Button>
      </div>
    </form>
  )
}
