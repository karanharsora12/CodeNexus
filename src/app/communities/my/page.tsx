import { db } from "@/lib/db";
import { communities, communityMembers } from "@/lib/db/schema";
import { desc, eq, and, ilike } from "drizzle-orm";
import { CommunityCard } from "@/components/communities/community-card";
import { formatMemberCount } from "@/lib/helper";
import { getSession } from "@/lib/auth-utils";
import { Users, Compass } from "lucide-react";
import Link from "next/link";
import { LocalSearch } from "@/components/shared/local-search";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Communities - DevNexus",
  description: "Communities you've joined.",
};

export default async function MyCommunitiesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const session = await getSession();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";

  let joinedCommunities: any[] = [];

  if (session) {
    const memberships = await db
      .select({ communityId: communityMembers.communityId })
      .from(communityMembers)
      .where(eq(communityMembers.userId, session.id));

    const communityIds = memberships.map((m) => m.communityId);

      if (communityIds.length > 0) {
        // Build query condition dynamically to avoid typescript errors with `and(undefined, ...)`
        let condition;
        const searchCondition = q ? ilike(communities.name, `%${q}%`) : undefined;
        const idCondition = communityIds.length === 1 ? eq(communities.id, communityIds[0]) : undefined;
        
        if (searchCondition && idCondition) {
          condition = and(idCondition, searchCondition);
        } else if (searchCondition) {
          condition = searchCondition;
        } else if (idCondition) {
          condition = idCondition;
        }

        const dbCommunities = await db
          .select()
          .from(communities)
          .where(condition)
        .orderBy(desc(communities.memberCount));

      joinedCommunities = dbCommunities
        .filter((c) => communityIds.includes(c.id))
        .map((c) => ({
          id: c.id,
          name: c.name,
          description: c.description,
          memberCount: formatMemberCount(c.memberCount),
          icon: c.icon,
          isJoined: true,
        }));
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Users className="size-5" />
          </span>
          My Communities
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Communities you&apos;ve joined and contribute to.
        </p>
      </section>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-border/60">
        <Link
          href="/communities/my"
          className="relative border-b-2 border-primary px-4 py-2.5 text-sm font-medium text-foreground"
        >
          My Communities
        </Link>
        <Link
          href="/communities/all"
          className="border-b-2 border-transparent px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          All Communities
        </Link>
      </div>

      <div className="flex w-full mt-2">
        <LocalSearch placeholder="Search your communities..." />
      </div>

      {/* Content */}
      {!session ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <Users className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Sign in to see your communities
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Join communities to see them listed here.
            </p>
          </div>
        </div>
      ) : joinedCommunities.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
            <Users className="size-7" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              No communities joined yet
            </h3>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
              Browse communities and join the ones that interest you.
            </p>
          </div>
          <Link
            href="/communities/all"
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Compass className="size-4" />
            Explore Communities
          </Link>
        </div>
      ) : (
        <>
          <p className="text-xs text-muted-foreground">
            {joinedCommunities.length} joined{" "}
            {joinedCommunities.length === 1 ? "community" : "communities"}
          </p>
          <div className="grid grid-cols-1 gap-3 pb-10 sm:grid-cols-2">
            {joinedCommunities.map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
