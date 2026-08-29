"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  MessageCircle,
  MoreHorizontal,
  Share2,
  Flag,
  EyeOff,
  Link as LinkIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatTimeAgo } from "@/lib/helper";
import { CommentForm } from "./comment-form";
import { SaveButton } from "./save-button";
import { ShareButton } from "./share-button";
import { PostViewTracker } from "./post-view-tracker";
import { Suspense, useState, useTransition, useEffect } from "react";
import { togglePostVote } from "@/lib/actions/vote";

interface PostDetailProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    tags: string[];
    commentCount: number;
    upvotes: number;
    createdAt: Date;
    community: string;
    author: string;
    isSaved?: boolean;
    userVote?: "up" | "down" | null;
  };
  children?: React.ReactNode;
}

function communityHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

function formatCount(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(value);
}

function VoteButton({ direction, active, onClick, disabled }: { direction: "up" | "down", active?: boolean, onClick?: () => void, disabled?: boolean }) {
  const Icon = direction === "up" ? ArrowUp : ArrowDown;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "up" ? "Upvote" : "Downvote"}
      className={cn(
        "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full transition-colors",
        active
          ? direction === "up"
            ? "bg-primary/15 text-primary"
            : "bg-destructive/15 text-destructive"
          : "text-muted-foreground/70 hover:bg-accent hover:text-foreground",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <Icon className="size-5" strokeWidth={2.5} fill={active ? "currentColor" : "none"} />
    </button>
  );
}

export function PostDetail({ post, children }: PostDetailProps) {
  if (!post) {
    notFound();
  }

  const [votes, setVotes] = useState(post.upvotes);
  const [userVote, setUserVote] = useState<"up" | "down" | null>(post.userVote || null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setVotes(post.upvotes);
    setUserVote(post.userVote || null);
  }, [post.upvotes, post.userVote]);

  const handleVote = (direction: "up" | "down") => {
    const prev = userVote;
    const prevVotes = votes;
    let newVote: "up" | "down" | null = null;
    let newVotes = votes;

    if (direction === "up") {
      if (userVote === "up") {
        newVote = null;
        newVotes = votes - 1;
      } else {
        newVote = "up";
        newVotes = userVote === "down" ? votes + 2 : votes + 1;
      }
    } else {
      if (userVote === "down") {
        newVote = null;
        newVotes = votes + 1;
      } else {
        newVote = "down";
        newVotes = userVote === "up" ? votes - 2 : votes - 1;
      }
    }

    setUserVote(newVote);
    setVotes(newVotes);

    startTransition(async () => {
      const result = await togglePostVote(post.id, newVote);
      if (result.error) {
        setUserVote(prev);
        setVotes(prevVotes);
      }
    });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/post/${post.id}`
      );
    } catch {}
  };

  const hue = communityHue(post.community);
  const formattedVotes = formatCount(votes);
  const timeAgo = formatTimeAgo(post.createdAt);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      <PostViewTracker postId={post.id} />
      <article className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
        <div className="flex">
          {/* Vote rail — desktop */}
          <div className="hidden w-14 shrink-0 flex-col items-center gap-1 border-r border-border/60 bg-muted/20 py-4 sm:flex">
            <VoteButton direction="up" active={userVote === "up"} onClick={() => handleVote("up")} disabled={isPending} />
            <span className={cn("my-1 text-sm font-bold tabular-nums", userVote === "up" ? "text-primary" : userVote === "down" ? "text-destructive" : "text-foreground")}>
              {formattedVotes}
            </span>
            <VoteButton direction="down" active={userVote === "down"} onClick={() => handleVote("down")} disabled={isPending} />
          </div>

          <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 lg:p-6">
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground sm:text-sm">
              <span className="flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold uppercase text-white ring-2 ring-foreground/10"
                  style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
                >
                  {post.community.charAt(0)}
                </span>
                <Link
                  href={`/community/${post.community}`}
                  className="font-bold text-foreground/90 transition-colors hover:text-primary"
                >
                  r/{post.community}
                </Link>
              </span>

              <span className="shrink-0 text-border/70" aria-hidden>
                •
              </span>

              <span>
                Posted by{" "}
                <Link
                  href="/profile"
                  className="font-medium transition-colors hover:text-foreground hover:underline"
                >
                  {post.author}
                </Link>
              </span>

              <span className="shrink-0 text-border/70" aria-hidden>
                •
              </span>
              <span>{timeAgo}</span>
            </div>

            {/* Title */}
            <h1 className="mt-4 text-xl font-bold leading-tight tracking-tight text-foreground sm:text-2xl lg:text-3xl">
              {post.title}
            </h1>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Link key={tag} href={`/category/${tag.toLowerCase()}`}>
                    <Badge
                      variant="secondary"
                      className="rounded-md bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {tag}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}

            {/* Content (Excerpt) */}
            <div className="mt-5 text-sm leading-relaxed text-foreground sm:text-base md:leading-loose">
              {post.excerpt.split("\n").map((paragraph, idx) => (
                <p key={idx} className="mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Action bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {/* Mobile vote controls */}
              <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-border/50 bg-muted/40 py-1 pl-1 pr-3 sm:hidden">
                <VoteButton direction="up" active={userVote === "up"} onClick={() => handleVote("up")} disabled={isPending} />
                <span className={cn("px-2 text-xs font-bold tabular-nums", userVote === "up" ? "text-primary" : userVote === "down" ? "text-destructive" : "text-foreground")}>
                  {formattedVotes}
                </span>
                <VoteButton direction="down" active={userVote === "down"} onClick={() => handleVote("down")} disabled={isPending} />
              </div>

              <Button
                variant="secondary"
                className="gap-2 rounded-full font-semibold hover:bg-secondary/80"
              >
                <MessageCircle className="size-4" />
                {post.commentCount} Comments
              </Button>

              <ShareButton />

              <SaveButton postId={post.id} initialIsSaved={!!post.isSaved} />

              <DropdownMenu>
                <DropdownMenuTrigger className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground">
                  <MoreHorizontal className="size-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[160px]">
                  <DropdownMenuItem onClick={handleShare}>
                    <LinkIcon className="mr-2 size-4" />
                    Copy Link
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <EyeOff className="mr-2 size-4" />
                    Hide Post
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive focus:text-destructive">
                    <Flag className="mr-2 size-4" />
                    Report
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </article>

      {/* Comments section */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-6 shadow-sm">
        <h2 className="mb-6 text-lg font-semibold tracking-tight text-foreground">
          Comments ({post.commentCount})
        </h2>

        <CommentForm postId={post.id} />

        <Suspense
          fallback={
            <div className="mt-8 text-center text-sm text-muted-foreground">
              Loading comments...
            </div>
          }
        >
          {children}
        </Suspense>
      </div>
    </div>
  );
}
