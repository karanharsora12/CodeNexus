export interface Community {
  id: string;
  name: string;
  memberCount: string | number;
  icon?: string | null;
}

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Globe } from "lucide-react"

export function CommunityCard({ community }: { community: Community }) {
  return (
    <Card className="flex items-center justify-between p-3 border-none shadow-none bg-transparent hover:bg-muted/50 transition-colors rounded-lg group">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10 text-primary">
          <Globe className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-sm group-hover:text-primary transition-colors">{community.name}</span>
          <span className="text-xs text-muted-foreground">{community.memberCount} members</span>
        </div>
      </div>
      <Button variant="outline" size="sm" className="rounded-full px-4 font-semibold hover:bg-primary hover:text-primary-foreground transition-colors">
        Join
      </Button>
    </Card>
  )
}
