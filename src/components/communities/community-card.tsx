"use client";

export interface Community {
  id: string;
  name: string;
  description?: string | null;
  memberCount: string | number;
  icon?: string | null;
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function communityHue(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return hash % 360;
}

export function CommunityCard({ community }: { community: Community }) {
  const hue = communityHue(community.name);

  const formattedMembers =
    typeof community.memberCount === "number"
      ? community.memberCount >= 1000000
        ? (community.memberCount / 1000000).toFixed(1) + "M"
        : community.memberCount >= 1000
          ? (community.memberCount / 1000).toFixed(0) + "K"
          : community.memberCount
      : community.memberCount;

  return (
    <Link
      href={`/communities/${community.id}`}
      className="group flex items-center gap-3 rounded-xl border border-border/60 bg-card p-3 transition-all duration-150 hover:border-border hover:bg-muted/40"
    >
      {/* Avatar */}
      <Avatar className="size-10 shrink-0">
        <AvatarImage src={community.icon || undefined} />
        <AvatarFallback
          className="text-xs font-bold text-white"
          style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
        >
          {community.name.slice(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
          {community.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {formattedMembers} members
        </p>
      </div>

      {/* Join Button */}
      <Button
        variant="secondary"
        size="sm"
        className="shrink-0 rounded-full px-3.5 font-semibold"
        onClick={(e) => e.preventDefault()}
      >
        Join
      </Button>
    </Link>
  );
}
