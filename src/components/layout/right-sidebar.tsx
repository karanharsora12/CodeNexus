import { TrendingUp, MessageCircle, ShieldCheck, Hash } from "lucide-react";
import { db } from "@/lib/db";
import { communities, posts } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatTimeAgo } from "@/lib/helper";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function SideSection({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border/60 bg-card">
      <header className="flex items-center justify-between border-b border-border/40 px-4 py-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80">
          {title}
        </h3>
        {action}
      </header>
      <div>{children}</div>
    </section>
  );
}

function communityHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

export async function RightSidebar() {
  const topPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      upvotes: posts.upvotes,
      commentCount: posts.commentCount,
      createdAt: posts.createdAt,
      communityName: communities.name,
      communityIcon: communities.icon,
    })
    .from(posts)
    .innerJoin(communities, eq(posts.communityId, communities.id))
    .orderBy(desc(posts.upvotes))
    .limit(5);

  const dbCommunities = await db
    .select()
    .from(communities)
    .orderBy(desc(communities.memberCount))
    .limit(5);

  const formattedCommunities = dbCommunities.map((c) => ({
    id: c.id,
    name: c.name,
    memberCount:
      c.memberCount >= 1000
        ? `${(c.memberCount / 1000).toFixed(0)}K`
        : c.memberCount.toString(),
    icon: c.icon,
  }));

  return (
    <div className="w-full py-6">
      <div className="space-y-3.5 mr-5">
        {/* Trending Posts - Reddit style */}
        <SideSection
          title="Trending"
          action={
            <button className="text-xs font-semibold text-primary hover:underline">
              Clear
            </button>
          }
        >
          <div className="divide-y divide-border/40">
            {topPosts.map((post) => {
              const hue = communityHue(post.communityName);
              return (
                <Link
                  key={post.id}
                  href={`/post/${post.id}`}
                  className="group flex gap-3 px-4 py-3 transition-colors hover:bg-muted/40"
                >
                  {/* Community Avatar */}
                  <Avatar className="size-8 shrink-0">
                    <AvatarImage src={post.communityIcon || undefined} />
                    <AvatarFallback
                      className="text-[10px] font-bold text-white"
                      style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
                    >
                      {post.communityName.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">
                        r/{post.communityName}
                      </span>
                      <span>·</span>
                      <span>{formatTimeAgo(post.createdAt)}</span>
                    </div>
                    <h4 className="mt-0.5 text-[13px] font-semibold leading-snug text-foreground/90 transition-colors group-hover:text-primary line-clamp-2">
                      {post.title}
                    </h4>
                    <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="size-3" />
                        {post.upvotes} upvotes
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="size-3" />
                        {post.commentCount} comments
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
            {topPosts.length === 0 && (
              <p className="px-4 py-8 text-center text-xs text-muted-foreground">
                No trending posts yet
              </p>
            )}
          </div>
        </SideSection>

        {/* Communities - Reddit style */}
        <SideSection
          title="Communities"
          action={
            <Link
              href="/communities"
              className="text-xs font-semibold text-primary hover:underline"
            >
              See All
            </Link>
          }
        >
          <div className="divide-y divide-border/40">
            {formattedCommunities.map((community) => {
              const hue = communityHue(community.name);
              return (
                <Link
                  key={community.id}
                  href={`/communities/${community.id}`}
                  className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted/40"
                >
                  <Avatar className="size-7 shrink-0">
                    <AvatarImage src={community.icon || undefined} />
                    <AvatarFallback
                      className="text-[9px] font-bold text-white"
                      style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
                    >
                      {community.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground/90 transition-colors group-hover:text-primary">
                      {community.name}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {community.memberCount} members
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </SideSection>

        {/* Guidelines */}
        <section className="rounded-xl border border-primary/20 bg-primary/[0.03] p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="grid size-6 place-items-center rounded-md bg-primary/15 text-primary">
              <ShieldCheck className="size-3.5" />
            </span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground/80">
              Guidelines
            </h3>
          </div>
          <div className="space-y-1.5">
            {[
              "Be respectful and constructive",
              "Share knowledge openly",
              "No spam or self-promotion",
              "Keep discussions relevant",
            ].map((rule, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <Hash className="mt-0.5 size-3 shrink-0 text-primary/60" />
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {rule}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="px-3 pt-1">
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-muted-foreground/60">
            <Link
              href="/about"
              className="transition-colors hover:text-foreground/60"
            >
              About
            </Link>
            <Link
              href="/careers"
              className="transition-colors hover:text-foreground/60"
            >
              Careers
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground/60"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="transition-colors hover:text-foreground/60"
            >
              Privacy
            </Link>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground/40">
            &copy; 2026 DevNexus
          </p>
        </div>
      </div>
    </div>
  );
}
