"use server";

import { db } from "@/lib/db";
import { postVotes, commentVotes, posts, comments } from "@/lib/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth-utils";

export async function togglePostVote(postId: string, direction: "up" | "down" | null) {
  if (!postId) {
    return { error: "Post ID is required." };
  }

  try {
    const user = await getSession();
    if (!user) {
      return { error: "Not authenticated." };
    }

    const value = direction === "up" ? 1 : direction === "down" ? -1 : 0;

    await db.transaction(async (tx) => {
      // Find existing vote
      const [existingVote] = await tx
        .select()
        .from(postVotes)
        .where(and(eq(postVotes.postId, postId), eq(postVotes.userId, user.id)))
        .limit(1);

      const previousValue = existingVote ? existingVote.value : 0;
      
      // Calculate net change in upvotes
      const netChange = value - previousValue;

      if (netChange !== 0) {
        // Update post vote total
        await tx
          .update(posts)
          .set({ upvotes: sql`${posts.upvotes} + ${netChange}` })
          .where(eq(posts.id, postId));
      }

      // Update or delete vote record
      if (value === 0) {
        if (existingVote) {
          await tx
            .delete(postVotes)
            .where(eq(postVotes.id, existingVote.id));
        }
      } else {
        if (existingVote) {
          await tx
            .update(postVotes)
            .set({ value })
            .where(eq(postVotes.id, existingVote.id));
        } else {
          await tx
            .insert(postVotes)
            .values({
              userId: user.id,
              postId,
              value,
            });
        }
      }
    });

    revalidatePath("/");
    revalidatePath(`/post/${postId}`);

    return { success: true };
  } catch (error) {
    console.error("Failed to toggle post vote:", error);
    return { error: "Failed to toggle post vote." };
  }
}

export async function toggleCommentVote(commentId: string, direction: "up" | "down" | null) {
  if (!commentId) {
    return { error: "Comment ID is required." };
  }

  try {
    const user = await getSession();
    if (!user) {
      return { error: "Not authenticated." };
    }

    const value = direction === "up" ? 1 : direction === "down" ? -1 : 0;

    await db.transaction(async (tx) => {
      // Find existing vote
      const [existingVote] = await tx
        .select()
        .from(commentVotes)
        .where(and(eq(commentVotes.commentId, commentId), eq(commentVotes.userId, user.id)))
        .limit(1);

      const previousValue = existingVote ? existingVote.value : 0;
      
      // Calculate net change in upvotes
      const netChange = value - previousValue;

      if (netChange !== 0) {
        // Update comment vote total
        await tx
          .update(comments)
          .set({ upvotes: sql`${comments.upvotes} + ${netChange}` })
          .where(eq(comments.id, commentId));
      }

      // Update or delete vote record
      if (value === 0) {
        if (existingVote) {
          await tx
            .delete(commentVotes)
            .where(eq(commentVotes.id, existingVote.id));
        }
      } else {
        if (existingVote) {
          await tx
            .update(commentVotes)
            .set({ value })
            .where(eq(commentVotes.id, existingVote.id));
        } else {
          await tx
            .insert(commentVotes)
            .values({
              userId: user.id,
              commentId,
              value,
            });
        }
      }
    });

    // We can't revalidate easily here without the postId, but revalidating the parent page is usually fine
    // However we don't have the postId. We can fetch it if needed.
    // For now, client side optimistic updates handle the immediate UI change.

    return { success: true };
  } catch (error) {
    console.error("Failed to toggle comment vote:", error);
    return { error: "Failed to toggle comment vote." };
  }
}
