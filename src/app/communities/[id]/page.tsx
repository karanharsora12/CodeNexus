import { db } from "@/lib/db";
import {
  communities,
  posts,
  users,
  communityMembers,
} from "@/lib/db/schema";
import { eq, desc, and, count } from "drizzle-orm";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth-utils";
import { formatMemberCount, formatTimeAgo } from "@/lib/helper";
import { JoinButton } from "./join-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PostCard } from "@/components/posts/post-card";
import {
  Globe,
  Users,
  Calendar,
  ArrowLeft,
  PenSquare,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

function communityHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const [community] = await db
    .select()
    .from(communities)
    .where(eq(communities.id, id))
    .limit(1);

  if (!community) return { title: "Community Not Found" };

  return {
    title: `${community.name} - DevNexus`,
    description:
      community.description || `Join ${community.name} on DevNexus`,
  };
}

export default async function CommunityDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await getSession();

  const [community] = await db
    .select()
    .from(communities)
    .where(eq(communities.id, id))
    .limit(1);

  if (!community) notFound();

  const hue = communityHue(community.name);

  // Check if user has joined
  let isJoined = false;
  if (session) {
    const [membership] = await db
      .select()
      .from(communityMembers)
      .where(
        and(
          eq(communityMembers.userId, session.id),
          eq(communityMembers.communityId, id),
        ),
      )
      .limit(1);
    isJoined = !!membership;
  }

  // Get member count
  const [memberCountResult] = await db
    .select({ value: count() })
    .from(communityMembers)
    .where(eq(communityMembers.communityId, id));

  // Get community posts
  const dbPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      excerpt: posts.excerpt,
      tags: posts.tags,
      commentCount: posts.commentCount,
      upvotes: posts.upvotes,
      createdAt: posts.createdAt,
      community: communities.name,
      author: users.name,
    })
    .from(posts)
    .innerJoin(communities, eq(posts.communityId, communities.id))
    .innerJoin(users, eq(posts.authorId, users.id))
    .where(eq(posts.communityId, id))
    .orderBy(desc(posts.createdAt));

  // Get saved posts
  let savedPostIds = new Set<string>();
  if (session) {
    const { savedPosts } = await import("@/lib/db/schema");
    const saves = await db
      .select({ postId: savedPosts.postId })
      .from(savedPosts)
      .where(eq(savedPosts.userId, session.id));
    saves.forEach((s) => savedPostIds.add(s.postId));
  }

  const formattedPosts = dbPosts.map((p) => ({
    ...p,
    timeAgo: formatTimeAgo(p.createdAt),
    tags: p.tags || [],
    author: p.author || "Unknown",
    isSaved: savedPostIds.has(p.id),
  }));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Back Link */}
      <Link
        href="/communities/all"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground w-fit"
      >
        <ArrowLeft className="size-4" />
        All Communities
      </Link>

      {/* Community Header */}
      <section className="rounded-2xl border border-border/60 bg-card overflow-hidden">
        {/* Banner */}
        <div
          className="h-24"
          style={{
            background: `linear-gradient(135deg, hsl(${hue} 72% 50% / 0.2), hsl(${hue} 72% 50% / 0.05))`,
          }}
        />

        {/* Info */}
        <div className="relative px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="-mt-8 mb-3 sm:-mt-10 sm:mb-4">
            <Avatar className="size-16 ring-4 ring-card sm:size-20">
              <AvatarImage src={community.icon || undefined} />
              <AvatarFallback
                className="text-lg font-bold text-white sm:text-xl"
                style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
              >
                {community.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {community.name}
              </h1>
              {community.description && (
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {community.description}
                </p>
              )}
            </div>

            <JoinButton
              communityId={community.id}
              initialIsJoined={isJoined}
            />
          </div>

          {/* Stats */}
          <div className="mt-4 flex flex-wrap gap-4 border-t border-border/60 pt-4 sm:mt-5 sm:gap-5">
            <div className="flex items-center gap-2">
              <Users className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {formatMemberCount(memberCountResult?.value ?? 0)}
              </span>
              <span className="text-sm text-muted-foreground">members</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {formattedPosts.length}
              </span>
              <span className="text-sm text-muted-foreground">posts</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Created {new Date(community.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Create Post CTA */}
      {isJoined && (
        <Link
          href="/post/new"
          className="flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3 transition-colors hover:border-border hover:bg-muted/30"
        >
          <span className="grid size-9 place-items-center rounded-full bg-muted text-muted-foreground">
            <PenSquare className="size-4" />
          </span>
          <span className="text-sm text-muted-foreground">
            Create a post in {community.name}...
          </span>
        </Link>
      )}

      {/* Posts */}
      <section>
        <h2 className="mb-3 text-base font-bold text-foreground">Posts</h2>
        {formattedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 py-16 text-center gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-muted/60 text-muted-foreground/40">
              <PenSquare className="size-7" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                No posts yet
              </h3>
              <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                Be the first to share something with this community.
              </p>
            </div>
            {isJoined && (
              <Link
                href="/post/new"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <PenSquare className="size-4" />
                Create Post
              </Link>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-3 pb-10 sm:gap-4">
            {formattedPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
