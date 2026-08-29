"use server"

import { db } from "@/lib/db"
import { categories, communities } from "@/lib/db/schema"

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
