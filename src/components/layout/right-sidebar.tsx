import { CommunityCard } from "@/components/communities/community-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TrendingUp, MessageCircle, ShieldCheck } from "lucide-react";
import { db } from "@/lib/db";
import { communities, posts } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

import { formatMemberCount } from "@/lib/helper";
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
    <div className="h-[calc(100vh-88px)] pr-4 pb-16 overflow-y-auto">
      <div className="space-y-6">
        {/* Trending Discussions */}
        <Card className="bg-card/50 backdrop-blur border-border/50 shadow-sm">
          <CardHeader className="pb-3 px-4 pt-4">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Trending Discussions
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2 pb-2">
            <div className="flex flex-col gap-1">
              {trendingDiscussions.map((discussion, idx) => (
                <Link
                  href={`/post/${discussion.toLowerCase().replace(/\s+/g, "-")}`}
                  key={idx}
                  className="flex items-start gap-3 p-2 rounded-md hover:bg-muted/50 cursor-pointer transition-colors group"
                >
                  <span className="text-muted-foreground font-mono text-xs mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm font-medium leading-snug group-hover:text-primary transition-colors">
                    {discussion}
                  </p>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Popular Communities */}
        <Card className="bg-card/50 backdrop-blur border-border/50 shadow-sm">
          <CardHeader className="pb-3 px-4 pt-4">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              Popular Communities
            </CardTitle>
          </CardHeader>
          <CardContent className="px-2 pb-2">
            <div className="flex flex-col gap-1">
              {formattedCommunities.map((community) => (
                <CommunityCard key={community.id} community={community} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Community Guidelines */}
        <Card className="bg-primary/5 border-primary/20 shadow-sm">
          <CardHeader className="pb-2 px-4 pt-4">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-primary">
              <ShieldCheck className="h-4 w-4" />
              Community Guidelines
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-4">
              <li>Be respectful and constructive</li>
              <li>Share knowledge openly</li>
              <li>No spam or self-promotion</li>
              <li>Keep discussions strictly relevant</li>
            </ul>
          </CardContent>
        </Card>

        <div className="text-xs text-muted-foreground/60 px-2 flex flex-wrap gap-x-3 gap-y-1">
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
          <span className="w-full mt-1">© 2026 DevNexus</span>
        </div>
      </div>
    </div>
  );
}
