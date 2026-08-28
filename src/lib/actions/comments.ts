"use server"

import { db } from "@/lib/db"
import { comments, posts, users } from "@/lib/db/schema"
import { eq, sql } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function addComment(postId: string, content: string, parentId?: string) {
  if (!postId || !content || content.trim().length === 0) {
    return { error: "Post ID and content are required." }
  }

  try {
    // Get a mock user for now
    const [user] = await db.select().from(users).limit(1)
    if (!user) {
      return { error: "No users found in database." }
    }

    // Use a transaction to insert the comment and increment the post comment count
    await db.transaction(async (tx) => {
      await tx.insert(comments).values({
        postId,
        authorId: user.id,
        content: content.trim(),
        parentId: parentId || null,
      })

      await tx
        .update(posts)
        .set({ commentCount: sql`${posts.commentCount} + 1` })
        .where(eq(posts.id, postId))
    })

    revalidatePath(`/post/${postId}`)
    revalidatePath(`/`)
    
    return { success: true }
  } catch (error) {
    console.error("Failed to add comment:", error)
    return { error: "Failed to add comment." }
  }
}
