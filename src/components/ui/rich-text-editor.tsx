"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Placeholder from "@tiptap/extension-placeholder"
import { Bold, Italic, Strikethrough, Code, List, ListOrdered } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect } from "react"

interface RichTextEditorProps {
  content: string
  onChange: (content: string) => void
  disabled?: boolean
  placeholder?: string
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null
  }

  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-border/50 bg-muted/20 px-3 py-2 rounded-t-xl">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("bold") && "bg-muted text-foreground font-bold"
        )}
      >
        <Bold className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("italic") && "bg-muted text-foreground font-bold"
        )}
      >
        <Italic className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        disabled={!editor.can().chain().focus().toggleStrike().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("strike") && "bg-muted text-foreground font-bold"
        )}
      >
        <Strikethrough className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleCode().run()}
        disabled={!editor.can().chain().focus().toggleCode().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("code") && "bg-muted text-foreground font-bold"
        )}
      >
        <Code className="size-4" />
      </button>
      <div className="w-[1px] h-4 bg-border/50 mx-1" />
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("bulletList") && "bg-muted text-foreground font-bold"
        )}
      >
        <List className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={cn(
          "p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",
          editor.isActive("orderedList") && "bg-muted text-foreground font-bold"
        )}
      >
        <ListOrdered className="size-4" />
      </button>
    </div>
  )
}

export function RichTextEditor({ content, onChange, disabled, placeholder = "What are your thoughts?" }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder,
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content,
    editable: !disabled,
    onUpdate: ({ editor }) => {
      // Send raw text or HTML. For now, let's send plain text for consistency with our previous DB, 
      // or we can just send the HTML. Since it's a rich text editor, sending HTML makes sense.
      // Wait, our DB schema just says "text". HTML is fine. 
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: "prose prose-sm dark:prose-invert max-w-none focus:outline-none min-h-[80px] px-4 py-3 text-sm",
      },
    },
  })

  // Sync disable state
  useEffect(() => {
    if (editor) {
      editor.setEditable(!disabled)
    }
  }, [disabled, editor])

  // Optional: Update content when prop changes if it was cleared externally
  useEffect(() => {
    if (editor && content === "" && editor.getHTML() !== "<p></p>") {
      editor.commands.clearContent()
    }
  }, [content, editor])

  return (
    <div className={cn(
      "w-full rounded-xl border border-border/70 bg-background transition-colors focus-within:ring-1 focus-within:ring-primary focus-within:border-primary",
      disabled && "opacity-50 cursor-not-allowed"
    )}>
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}
