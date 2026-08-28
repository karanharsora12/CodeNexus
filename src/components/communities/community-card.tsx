export interface Community {
  id: string;
  name: string;
  memberCount: string | number;
  icon?: string | null;
}

import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

function communityHue(name: string): number {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  }
  return hash % 360
}

export function CommunityCard({ community }: { community: Community }) {
  const hue = communityHue(community.name)

  return (
    <div className="group flex items-center justify-between gap-2 rounded-xl p-2.5 transition-colors hover:bg-muted/50">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full text-white shadow-sm transition-transform group-hover:scale-105"
          style={{ backgroundColor: `hsl(${hue} 72% 50%)` }}
        >
          <Globe className="size-5" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold leading-tight text-foreground transition-colors group-hover:text-primary">
            {community.name}
          </span>
          <span className="text-xs text-muted-foreground">{community.memberCount} members</span>
        </div>
      </div>
      <Button
        variant="outline"
        size="sm"
        className="shrink-0 rounded-full px-3.5 font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        Join
      </Button>
    </div>
  )
}