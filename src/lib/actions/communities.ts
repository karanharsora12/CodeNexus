"use server"

import { db } from "@/lib/db"
import { categories, communities, communityMembers } from "@/lib/db/schema"
import { eq, and, count } from "drizzle-orm"
import { getSession } from "@/lib/auth-utils"
import { revalidatePath } from "next/cache"

export async function getCommunitiesByCategory() {
  try {
    const allCategories = await db.select().from(categories).orderBy(categories.order);
    const allCommunities = await db.select().from(communities);

    // Group communities by category
    const grouped = allCategories.map(cat => {
      return {
        ...cat,
        communities: allCommunities.filter(c => c.categoryId === cat.id)
      }
    }).filter(cat => cat.communities.length > 0); // Only return categories with communities

    return { success: true, data: grouped }
  } catch (error) {
    console.error("Failed to fetch communities by category:", error)
    return { error: "Failed to fetch communities." }
  }
}

export async function toggleJoinCommunity(communityId: string) {
  try {
    const user = await getSession()
    if (!user) {
      return { error: "Not authenticated." }
    }

    const [existing] = await db
      .select()
      .from(communityMembers)
      .where(
        and(
          eq(communityMembers.userId, user.id),
          eq(communityMembers.communityId, communityId)
        )
      )
      .limit(1)

    if (existing) {
      // Leave
      await db
        .delete(communityMembers)
        .where(eq(communityMembers.id, existing.id))

      // Decrement member count
      const [community] = await db
        .select({ memberCount: communities.memberCount })
        .from(communities)
        .where(eq(communities.id, communityId))
        .limit(1)

      if (community) {
        await db
          .update(communities)
          .set({ memberCount: Math.max(0, community.memberCount - 1) })
          .where(eq(communities.id, communityId))
      }

      revalidatePath("/communities")
      return { success: true, isJoined: false }
    } else {
      // Join
      await db.insert(communityMembers).values({
        userId: user.id,
        communityId,
      })

      // Increment member count
      const [community] = await db
        .select({ memberCount: communities.memberCount })
        .from(communities)
        .where(eq(communities.id, communityId))
        .limit(1)

      if (community) {
        await db
          .update(communities)
          .set({ memberCount: community.memberCount + 1 })
          .where(eq(communities.id, communityId))
      }

      revalidatePath("/communities")
      return { success: true, isJoined: true }
    }
  } catch (error) {
    console.error("Failed to toggle community membership:", error)
    return { error: "Failed to update membership." }
  }
}

export async function checkUserCommunities(communityIds: string[]) {
  try {
    const user = await getSession()
    if (!user) return new Set<string>()

    const memberships = await db
      .select({ communityId: communityMembers.communityId })
      .from(communityMembers)
      .where(
        and(
          eq(communityMembers.userId, user.id),
        )
      )

    return new Set(memberships.map((m) => m.communityId))
  } catch (error) {
    console.error("Failed to check user communities:", error)
    return new Set<string>()
  }
}

export async function getUserCommunityIds() {
  try {
    const user = await getSession()
    if (!user) return []

    const memberships = await db
      .select({ communityId: communityMembers.communityId })
      .from(communityMembers)
      .where(eq(communityMembers.userId, user.id))

    return memberships.map((m) => m.communityId)
  } catch (error) {
    console.error("Failed to get user communities:", error)
    return []
  }
}
