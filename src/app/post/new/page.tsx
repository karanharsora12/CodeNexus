import { db } from "@/lib/db";
import { communities } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { NewPostForm } from "./form";

export default async function NewPostPage() {
  const dbCommunities = await db
    .select({
      id: communities.id,
      name: communities.name,
      icon: communities.icon,
    })
    .from(communities)
    .orderBy(desc(communities.memberCount))
    .limit(20);

  return <NewPostForm communities={dbCommunities} />;
}
