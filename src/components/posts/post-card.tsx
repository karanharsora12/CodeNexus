"use client";

import Link from "next/link";
import * as React from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUp,
  MessageCircle,
  MoreHorizontal,
  Share2,
  Bookmark,
  Check,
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
import { toggleSavePost } from "@/lib/actions/posts";
import { togglePostVote } from "@/lib/actions/vote";

export interface Post {
  id: string;
  community: string;
  author: string;
  timeAgo: string;
  title: string;
  excerpt: string;
  tags: string[];
  commentCount: number;
  upvotes: number;
  isSaved?: boolean;
  userVote?: "up" | "down" | null;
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

function VoteButton({
  direction,
  active,
  onClick,
}: {
  direction: "up" | "down";
  active?: boolean;
  onClick?: () => void;
}) {
  const Icon = direction === "up" ? ArrowUp : ArrowDown;
  return (
    <button
      onClick={onClick}
      aria-label={direction === "up" ? "Upvote" : "Downvote"}
      className={cn(
        "grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg transition-all duration-150",
        active
          ? direction === "up"
            ? "bg-primary/15 text-primary"
            : "bg-destructive/15 text-destructive"
          : "text-muted-foreground/60 hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon
        className="size-[18px]"
        strokeWidth={2.5}
        fill={active ? "currentColor" : "none"}
      />
    </button>
  );
}

export function PostCard({ post }: { post: Post }) {
  const [votes, setVotes] = React.useState(post.upvotes);
  const [userVote, setUserVote] = React.useState<"up" | "down" | null>(
    post.userVote || null,
  );
  const [isSaved, setIsSaved] = React.useState(!!post.isSaved);
  const [isPending, startTransition] = React.useTransition();
  const [copied, setCopied] = React.useState(false);

  // Sync state if post prop changes (e.g., from server navigation)
  React.useEffect(() => {
    setVotes(post.upvotes);
    setUserVote(post.userVote || null);
    setIsSaved(!!post.isSaved);
  }, [post.upvotes, post.userVote, post.isSaved]);

  const hue = communityHue(post.community);
  const formattedVotes = formatCount(votes);
  const postHref = `/post/${post.id}`;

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
        // Revert on error
        setUserVote(prev);
        setVotes(prevVotes);
      }
    });
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    startTransition(async () => {
      const result = await toggleSavePost(post.id);
      if (result.error) {
        setIsSaved(!!post.isSaved);
      } else if (result.success) {
        setIsSaved(result.isSaved!);
      }
    });
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/post/${post.id}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <article className="group relative flex overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-200 hover:border-border hover:shadow-md">
      {/* Vote Rail */}
      <div className="hidden w-[52px] shrink-0 flex-col items-center gap-0.5 border-r border-border/40 bg-muted/20 py-3 sm:flex">
        <VoteButton
          direction="up"
          active={userVote === "up"}
          onClick={() => handleVote("up")}
        />
        <span
          className={cn(
            "my-0.5 text-xs font-bold tabular-nums transition-colors",
            userVote === "up"
              ? "text-primary"
              : userVote === "down"
                ? "text-destructive"
                : "text-foreground",
          )}
        >
          {formattedVotes}
        </span>
        <VoteButton
          direction="down"
          active={userVote === "down"}
          onClick={() => handleVote("down")}
        />
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Meta */}
        <div className="flex items-center gap-2 px-4 pt-3 text-xs text-muted-foreground sm:pt-3.5">
          <span className="flex min-w-0 items-center gap-1.5">
            <span
              className="grid size-[18px] shrink-0 place-items-center rounded-full text-[8px] font-bold uppercase text-white"
              style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
            >
              {post.community.charAt(0)}
            </span>
            <span className="font-semibold text-foreground/80">
              {post.community}
            </span>
          </span>

          <span className="text-border/60" aria-hidden>
            &middot;
          </span>

          <span className="hidden min-[440px]:inline">
            Posted by <span className="text-foreground/70">{post.author}</span>
          </span>

          <span className="text-border/60 sm:hidden" aria-hidden>
            &middot;
          </span>
          <span>{post.timeAgo}</span>

          {/* Mobile votes */}
          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:hidden">
            <button
              onClick={() => handleVote("up")}
              className={cn(
                "grid size-6 place-items-center rounded transition-colors",
                userVote === "up" ? "text-primary" : "text-muted-foreground/60",
              )}
            >
              <ArrowUp className="size-3.5" strokeWidth={2.5} />
            </button>
            <span className="min-w-[20px] text-center text-[11px] font-bold tabular-nums">
              {formattedVotes}
            </span>
            <button
              onClick={() => handleVote("down")}
              className={cn(
                "grid size-6 place-items-center rounded transition-colors",
                userVote === "down"
                  ? "text-destructive"
                  : "text-muted-foreground/60",
              )}
            >
              <ArrowDown className="size-3.5" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Title */}
        <Link href={postHref} className="block px-4 pt-1.5">
          <h2 className="text-base font-semibold leading-snug tracking-tight text-foreground transition-colors sm:text-lg group-hover:text-primary">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <div className="px-4 pt-1.5 pb-2">
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {post.tags.map((tag) => (
              <Badge
                variant="secondary"
                className="rounded-md bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex items-center gap-1 border-t border-border/40 bg-muted/20 px-2 py-1.5">
          {/* Comments */}
          <Link
            href={postHref}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
          >
            <MessageCircle className="size-4" />
            <span>{post.commentCount}</span>
            <span className="hidden sm:inline">Comments</span>
          </Link>

          {/* Share */}
          <button
            onClick={handleShare}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
              copied
                ? "text-green-600 dark:text-green-400"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
            )}
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Share2 className="size-4" />
            )}
            <span className="hidden sm:inline">
              {copied ? "Copied!" : "Share"}
            </span>
          </button>

          {/* Save */}
          <button
            onClick={handleSave}
            disabled={isPending}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
              isSaved
                ? "text-primary hover:bg-primary/10"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
            )}
          >
            <Bookmark className={cn("size-4", isSaved && "fill-current")} />
            <span className="hidden sm:inline">
              {isSaved ? "Saved" : "Save"}
            </span>
          </button>

          {/* More */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="ml-auto grid size-8 place-items-center rounded-lg text-muted-foreground/60 transition-colors hover:bg-muted/70 hover:text-foreground">
                <MoreHorizontal className="size-4" />
              </button>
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
    </article>
  );
}
