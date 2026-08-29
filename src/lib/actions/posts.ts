"use server"

import { db } from "@/lib/db"
import { savedPosts, users, history, posts } from "@/lib/db/schema"
import { eq, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { getSession } from "@/lib/auth-utils"

export async function toggleSavePost(postId: string, path: string = "/") {
  if (!postId) {
    return { error: "Post ID is required." }
  }

  try {
    const user = await getSession()
    if (!user) {
      return { error: "Not authenticated." }
    }

    // Check if already saved
    const [existing] = await db
      .select()
      .from(savedPosts)
      .where(
        and(
          eq(savedPosts.postId, postId),
          eq(savedPosts.userId, user.id)
        )
      )
      .limit(1)

    let isSaved = false

    if (existing) {
      // Unsave
      await db
        .delete(savedPosts)
        .where(eq(savedPosts.id, existing.id))
      isSaved = false
    } else {
      // Save
      await db.insert(savedPosts).values({
        postId,
        userId: user.id,
      })
      isSaved = true
    }

    revalidatePath(path)
    
    return { success: true, isSaved }
  } catch (error) {
    console.error("Failed to toggle save post:", error)
    return { error: "Failed to toggle save post." }
  }
}

export async function recordPostView(postId: string) {
  if (!postId) return { error: "Post ID is required." }

  try {
    const user = await getSession()
    if (!user) return { error: "Not authenticated." }

    // Upsert into history table
    await db
      .insert(history)
      .values({
        userId: user.id,
        postId,
        viewedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: [history.userId, history.postId],
        set: { viewedAt: new Date() },
      })
    
    return { success: true }
  } catch (error) {
    console.error("Failed to record post view:", error)
    return { error: "Failed to record post view." }
  }
}

export async function createPost({
  title,
  communityId,
  excerpt,
  tags,
}: {
  title: string
  communityId: string
  excerpt: string
  tags?: string[]
}) {
  if (!title.trim()) {
    return { error: "Title is required." }
  }
  if (!communityId) {
    return { error: "Please select a community." }
  }
  if (!excerpt.trim() || excerpt === "<p></p>") {
    return { error: "Content is required." }
  }

  try {
    const user = await getSession()
    if (!user) {
      return { error: "Not authenticated." }
    }

    const id = `post_${crypto.randomUUID().slice(0, 8)}`

    await db.insert(posts).values({
      id,
      title: title.trim(),
      communityId,
      authorId: user.id,
      excerpt,
      tags: tags?.length ? tags : null,
    })

    revalidatePath("/")
    revalidatePath("/popular")
    revalidatePath("/communities")

    return { success: true, postId: id }
  } catch (error) {
    console.error("Failed to create post:", error)
    return { error: "Failed to create post." }
  }
}
