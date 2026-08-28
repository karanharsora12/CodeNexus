"use server"

import { db } from "@/lib/db"
import { savedPosts, users, history } from "@/lib/db/schema"
import { eq, and } from "drizzle-orm"
import { revalidatePath } from "next/cache"

export async function toggleSavePost(postId: string, path: string = "/") {
  if (!postId) {
    return { error: "Post ID is required." }
  }

  try {
    // Get a mock user for now
    const [user] = await db.select().from(users).limit(1)
    if (!user) {
      return { error: "No users found in database." }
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
    const [user] = await db.select().from(users).limit(1)
    if (!user) return { error: "No user found." }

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
