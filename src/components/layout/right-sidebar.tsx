import type { LucideIcon } from "lucide-react";
import { TrendingUp, MessageCircle, ShieldCheck } from "lucide-react";
import { CommunityCard } from "@/components/communities/community-card";
import { db } from "@/lib/db";
import { communities, posts } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import { cn } from "@/lib/utils";

import { formatMemberCount } from "@/lib/helper";

function SideSection({
  icon: Icon,
  title,
  children,
  tinted = false,
}: {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  tinted?: boolean;
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border bg-card shadow-sm",
        tinted ? "border-primary/25 bg-primary/5" : "border-border/70"
      )}
    >
      <header
        className={cn(
          "flex items-center gap-2 border-b px-4 py-3",
          tinted ? "border-primary/20" : "border-border/50 bg-muted/20"
        )}
      >
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-lg",
            tinted ? "bg-primary/15 text-primary" : "bg-primary/10 text-primary"
          )}
        >
          <Icon className="size-4" />
        </span>
        <h3 className="text-[13px] font-bold uppercase tracking-wider text-foreground">{title}</h3>
      </header>
      <div className="p-2.5">{children}</div>
    </section>
  );
}

export async function RightSidebar() {
  const dbCommunities = await db
    .select()
    .from(communities)
    .orderBy(desc(communities.memberCount))
    .limit(5);

  const formattedCommunities = dbCommunities.map((c) => ({
    id: c.id,
    name: c.name,
    memberCount: formatMemberCount(c.memberCount),
    icon: c.icon,
  }));

  const topPosts = await db
    .select({ title: posts.title })
    .from(posts)
    .orderBy(desc(posts.upvotes))
    .limit(5);

  const trendingDiscussions = topPosts.map((p) => p.title);

  return (
    <div className="h-[calc(100vh-88px)] pr-1 pb-16 overflow-y-auto">
      <div className="space-y-5">
        {/* Trending Discussions */}
        <SideSection icon={TrendingUp} title="Trending Discussions">
          <div className="flex flex-col gap-0.5">
            {trendingDiscussions.map((discussion, idx) => (
              <Link
                href={`/post/${discussion.toLowerCase().replace(/\s+/g, "-")}`}
                key={idx}
                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-muted/50"
              >
                <span className="mt-px w-4 shrink-0 pt-0.5 text-right font-mono text-xs font-semibold text-muted-foreground/60 transition-colors group-hover:text-primary">
                  {idx + 1}
                </span>
                <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground/90 transition-colors group-hover:text-primary">
                  {discussion}
                </p>
              </Link>
            ))}
          </div>
        </SideSection>

        {/* Popular Communities */}
        <SideSection icon={MessageCircle} title="Popular Communities">
          <div className="flex flex-col gap-0.5">
            {formattedCommunities.map((community) => (
              <CommunityCard key={community.id} community={community} />
            ))}
          </div>
        </SideSection>

        {/* Community Guidelines */}
        <SideSection icon={ShieldCheck} title="Community Guidelines" tinted>
          <ul className="space-y-2 pl-4 text-xs text-muted-foreground list-disc">
            <li>Be respectful and constructive</li>
            <li>Share knowledge openly</li>
            <li>No spam or self-promotion</li>
            <li>Keep discussions strictly relevant</li>
          </ul>
        </SideSection>

        <div className="px-3 text-xs text-muted-foreground/60 flex flex-wrap gap-x-3 gap-y-1">
          <Link href="/about" className="hover:underline">
            About
          </Link>
          <Link href="/careers" className="hover:underline">
            Careers
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <span className="mt-1 w-full">© 2026 DevNexus</span>
        </div>
      </div>
    </div>
  );
}