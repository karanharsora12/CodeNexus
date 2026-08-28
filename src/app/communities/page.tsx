import { db } from "@/lib/db"
import { communities } from "@/lib/db/schema"
import { desc } from "drizzle-orm"
import { CommunityCard } from "@/components/communities/community-card"
import { formatMemberCount } from "@/lib/helper"

export default async function CommunitiesPage() {
  const dbCommunities = await db
    .select()
    .from(communities)
    .orderBy(desc(communities.memberCount));

  const formattedCommunities = dbCommunities.map(c => ({
    id: c.id,
    name: c.name,
    memberCount: formatMemberCount(c.memberCount),
    icon: c.icon
  }));

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Communities
        </h1>
        <p className="text-lg text-muted-foreground mb-4">
          Discover and join developer communities that share your interests.
        </p>
      </div>

      <div className="flex flex-col gap-2 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formattedCommunities.map((community) => (
            <div key={community.id} className="border rounded-lg bg-card/30 p-1">
              <CommunityCard community={community} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
