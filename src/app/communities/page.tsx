import { db } from "@/lib/db";
import { communities } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { CommunityCard } from "@/components/communities/community-card";
import { formatMemberCount } from "@/lib/helper";
import { Users } from "lucide-react";

export default async function CommunitiesPage() {
  const dbCommunities = await db
    .select()
    .from(communities)
    .orderBy(desc(communities.memberCount));

  const formattedCommunities = dbCommunities.map((c) => ({
    id: c.id,
    name: c.name,
    memberCount: formatMemberCount(c.memberCount),
    icon: c.icon,
  }));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          Communities
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Discover and join developer communities that share your interests.
        </p>
      </section>

      {/* Stats Bar */}
      <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-card px-4 py-3">
        <div className="flex items-center gap-2">
          <Users className="size-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            {formattedCommunities.length}
          </span>
          <span className="text-sm text-muted-foreground">communities</span>
        </div>
      </div>

      {/* Communities Grid */}
      <div className="grid grid-cols-1 gap-3 pb-10 sm:grid-cols-2">
        {formattedCommunities.map((community) => (
          <CommunityCard key={community.id} community={community} />
        ))}
      </div>

      {/* Empty State */}
      {formattedCommunities.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <Users className="h-12 w-12 text-muted-foreground/30" />
          <h3 className="text-lg font-semibold">No communities yet</h3>
          <p className="max-w-sm text-sm text-muted-foreground">
            Be the first to create a community and start connecting with other
            developers.
          </p>
        </div>
      )}
    </div>
  );
}
