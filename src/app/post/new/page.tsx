import { db } from "@/lib/db";
import { getSession } from "@/lib/auth-utils";
import { redirect } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create a Post",
};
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
