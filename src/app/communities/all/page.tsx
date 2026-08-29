import { db } from "@/lib/db";
import { communities, communityMembers } from "@/lib/db/schema";
import { desc, eq, ilike } from "drizzle-orm";
import { CommunityCard } from "@/components/communities/community-card";
import { formatMemberCount } from "@/lib/helper";
import { getSession } from "@/lib/auth-utils";
import { Globe } from "lucide-react";
import Link from "next/link";
import { LocalSearch } from "@/components/shared/local-search";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Communities - DevNexus",
  description: "Discover and join developer communities.",
};

export default async function AllCommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const session = await getSession();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";

  // The condition for search
  const condition = q ? ilike(communities.name, `%${q}%`) : undefined;

  const dbCommunities = await db
    .select()
    .from(communities)
    .where(condition)
    .orderBy(desc(communities.memberCount));

  // Get user's joined communities
  let joinedIds = new Set<string>();
  if (session) {
    const memberships = await db
      .select({ communityId: communityMembers.communityId })
      .from(communityMembers)
      .where(eq(communityMembers.userId, session.id));
    memberships.forEach((m) => joinedIds.add(m.communityId));
  }

  const formattedCommunities = dbCommunities.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    memberCount: formatMemberCount(c.memberCount),
    icon: c.icon,
    isJoined: joinedIds.has(c.id),
  }));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Globe className="size-5" />
          </span>
          All Communities
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Discover and join developer communities that match your interests.
        </p>
      </section>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border/60">
        <Link
          href="/communities/my"
          className="border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          My Communities
        </Link>
        <Link
          href="/communities/all"
          className="relative border-b-2 border-primary px-4 py-2.5 text-sm font-medium text-foreground"
        >
          All Communities
        </Link>
      </div>

      <div className="flex w-full mt-2">
        <LocalSearch placeholder="Search all communities..." />
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-card px-4 py-3">
        <div className="flex items-center gap-2">
          <Globe className="size-4 text-primary" />
          <span className="text-sm font-medium text-foreground">
            {formattedCommunities.length}
          </span>
          <span className="text-sm text-muted-foreground">communities</span>
        </div>
        {session && (
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">
              {joinedIds.size}
            </span>
            joined
          </div>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-3 pb-10 sm:grid-cols-2">
        {formattedCommunities.map((community) => (
          <CommunityCard key={community.id} community={community} />
        ))}
      </div>

      {/* Empty */}
      {formattedCommunities.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <Globe className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No communities yet
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Be the first to create a community and start connecting with other
              developers.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
