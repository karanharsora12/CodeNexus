import { mockPosts, mockTrendingCommunities } from "@/lib/mock-data";
import { db } from "../src/lib/db";
import { users, communities, posts, categories } from "../src/lib/db/schema";
import * as dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";
import { sql } from "drizzle-orm";

dotenv.config({ path: ".env" });

async function main() {
  console.log("Seeding database...");

  try {
    // 0. Insert Categories
    const categoriesData = [
      { id: uuidv4(), name: "JavaScript", icon: "TerminalSquare", order: 1 },
      { id: uuidv4(), name: "React", icon: "Code", order: 2 },
      { id: uuidv4(), name: "Next.js", icon: "Layers", order: 3 },
      { id: uuidv4(), name: "Python", icon: "TerminalSquare", order: 4 },
      { id: uuidv4(), name: "AI", icon: "Cpu", order: 5 },
      { id: uuidv4(), name: "DevOps", icon: "Globe", order: 6 },
      { id: uuidv4(), name: "Open Source", icon: "Code", order: 7 },
    ];
    await db.insert(categories).values(categoriesData).onConflictDoNothing();

    const categoryMap = new Map<string, string>();
    categoriesData.forEach((c) => categoryMap.set(c.name, c.id));

    console.log(`Inserted ${categoriesData.length} categories.`);

    // 1. Insert Communities
    const communityData = mockTrendingCommunities.map((c) => ({
      id: c.id,
      name: c.name,
      categoryId: c.category ? categoryMap.get(c.category) : null,
      description: c.description || null,
      // convert "125K" to 125000, etc.
      memberCount: parseMemberCount(c.memberCount),
    }));

    await db
      .insert(communities)
      .values(communityData)
      .onConflictDoUpdate({
        target: communities.id,
        set: {
          categoryId: sql`EXCLUDED.category_id`,
          description: sql`EXCLUDED.description`,
        },
      });
    console.log(`Inserted ${communityData.length} communities.`);

    // 2. Extract unique authors and create users
    const uniqueAuthors = Array.from(new Set(mockPosts.map((p) => p.author)));
    const userMap = new Map<string, string>(); // name to userId

    for (const authorName of uniqueAuthors) {
      const id = uuidv4();
      userMap.set(authorName, id);
      await db
        .insert(users)
        .values({
          id,
          name: authorName,
          email: `${authorName.replace(/\s+/g, ".").toLowerCase()}@example.com`,
        })
        .onConflictDoNothing();
    }
    console.log(`Inserted ${uniqueAuthors.length} users.`);

    // 3. Map communities to IDs based on name or use a default one
    const communityMap = new Map<string, string>();
    for (const c of communityData) {
      communityMap.set(c.name, c.id);
    }

    // 4. Insert Posts
    const postData = mockPosts.map((p) => {
      // Find the community ID from the map, or use a fallback
      let communityId = communityMap.get(p.community);
      if (!communityId) {
        // If community is not in trending, create it first
        communityId = p.community.toLowerCase().replace(/[^a-z0-9]/g, "");
        communityMap.set(p.community, communityId);
      }

      return {
        id: p.id,
        communityId,
        authorId: userMap.get(p.author)!,
        title: p.title,
        excerpt: p.excerpt,
        tags: p.tags,
        commentCount: p.commentCount,
        upvotes: p.upvotes,
        createdAt: parseTimeAgo(p.timeAgo),
      };
    });

    // We need to ensure we insert any missing communities first
    const missingCommunities = Array.from(communityMap.entries())
      .filter(([name, id]) => !communityData.find((c) => c.id === id))
      .map(([name, id]) => ({ id, name, memberCount: 1000 }));

    if (missingCommunities.length > 0) {
      await db
        .insert(communities)
        .values(missingCommunities)
        .onConflictDoNothing();
      console.log(`Inserted ${missingCommunities.length} missing communities.`);
    }

    await db.insert(posts).values(postData).onConflictDoNothing();
    console.log(`Inserted ${postData.length} posts.`);

    console.log("Seeding complete!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
  process.exit(0);
}

function parseMemberCount(str: string): number {
  if (str.endsWith("M")) {
    return parseFloat(str) * 1000000;
  }
  if (str.endsWith("K")) {
    return parseFloat(str) * 1000;
  }
  return parseInt(str);
}

function parseTimeAgo(str: string): Date {
  const date = new Date();
  if (str.includes("h ago")) {
    const hours = parseInt(str.split("h")[0]);
    date.setHours(date.getHours() - hours);
  }
  return date;
}

main();
