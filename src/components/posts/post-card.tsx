import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { ArrowDown, ArrowUp, MessageCircle, MoreHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SaveButton } from "./save-button"
import { ShareButton } from "./share-button"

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
}

function communityHue(name: string): number {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  }
  return hash % 360
}

function formatCount(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`
  return String(value)
}

function VoteButton({
  direction,
  className,
}: {
  direction: "up" | "down"
  className?: string
}) {
  const Icon = direction === "up" ? ArrowUp : ArrowDown
  return (
    <button
      aria-label={direction === "up" ? "Upvote" : "Downvote"}
      className={cn(
        "grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground/70 transition-colors hover:bg-accent hover:text-foreground",
        className
      )}
    >
      <Icon className="size-4" strokeWidth={2.5} />
    </button>
  )
}

function FeedAction({
  icon: Icon,
  children,
  className,
  onClick,
}: {
  icon: LucideIcon
  children?: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground",
        className
      )}
    >
      <Icon className="size-4 shrink-0" />
      {children && <span className="truncate">{children}</span>}
    </button>
  )
}

export function PostCard({ post }: { post: Post }) {
  const hue = communityHue(post.community)
  const formattedVotes = formatCount(post.upvotes)
  const communityHref = `/community/${post.community}`
  const postHref = `/post/${post.id}`

  return (
    <article className="group relative flex overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
      {/* Vote rail — sm and up */}
      <div className="hidden w-12 shrink-0 flex-col items-center gap-0.5 border-r border-border/60 bg-muted/20 py-3.5 sm:flex">
        <VoteButton direction="up" />
        <span className="my-0.5 text-xs font-bold tabular-nums text-foreground">{formattedVotes}</span>
        <VoteButton direction="down" />
      </div>

      {/* Body */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Meta row */}
        <div className="flex items-center gap-2 px-4 pt-3.5 text-xs text-muted-foreground sm:pt-4">
          <span className="flex min-w-0 items-center gap-1.5">
            <span
              aria-hidden
              className="grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-bold uppercase text-white ring-2 ring-foreground/10"
              style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
            >
              {post.community.charAt(0)}
            </span>
            <Link
              href={communityHref}
              className="shrink-0 truncate font-semibold text-foreground/85 transition-colors hover:text-primary"
            >
              r/{post.community}
            </Link>
          </span>

          <span className="shrink-0 text-border/70" aria-hidden>•</span>

          <span className="hidden min-[440px]:inline">
            by{" "}
            <Link href="/profile" className="transition-colors hover:text-foreground hover:underline">
              {post.author}
            </Link>
          </span>

          <span className="hidden shrink-0 text-border/70 sm:inline" aria-hidden>•</span>
          <span className="hidden shrink-0 sm:inline">{post.timeAgo}</span>

          {/* Compact votes — mobile only */}
          <div className="ml-auto flex shrink-0 items-center gap-0.5 rounded-full border border-border/50 bg-muted/40 py-0.5 pl-1 pr-2 sm:hidden">
            <VoteButton direction="up" className="size-6 hover:bg-card" />
            <span className="text-[11px] font-bold tabular-nums">{formattedVotes}</span>
            <VoteButton direction="down" className="size-6 hover:bg-card" />
          </div>

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="More options"
            className="-mr-1 shrink-0 rounded-full text-muted-foreground/80 hover:bg-muted/70 hover:text-foreground"
          >
            <MoreHorizontal className="size-4" />
          </Button>
        </div>

        {/* Title */}
        <Link href={postHref} className="block px-4 pt-2">
          <h2 className="text-[17px] font-semibold leading-snug tracking-tight text-foreground transition-colors sm:text-lg group-hover:text-primary">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt + tags */}
        <div className="flex flex-col px-4 pb-4 pt-2">
          <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">{post.excerpt}</p>

          {post.tags.length > 0 && (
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
        </div>

        {/* Action bar */}
        <div className="mt-auto flex items-center gap-0.5 border-t border-border/60 bg-muted/30 px-2 py-1.5">
          <FeedAction icon={MessageCircle}>
            {post.commentCount}
            <span className="ml-0.5 hidden lg:inline">Comments</span>
          </FeedAction>
          <ShareButton 
            url={`${typeof window !== 'undefined' ? window.location.origin : ''}/post/${post.id}`} 
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium bg-transparent hover:bg-muted/70" 
          />
          <SaveButton 
            postId={post.id} 
            initialIsSaved={!!post.isSaved} 
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium bg-transparent hover:bg-muted/70" 
          />
        </div>
      </div>
    </article>
  )
}