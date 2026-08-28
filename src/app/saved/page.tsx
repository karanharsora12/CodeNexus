import { getSession } from "@/lib/auth-utils"
import { Bookmark, Inbox } from "lucide-react"

export default async function SavedPage() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <Bookmark className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="text-2xl font-bold">Authentication Required</h1>
        <p className="text-muted-foreground">Please log in to view your saved posts.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Bookmark className="h-8 w-8 text-primary" /> Saved Posts
        </h1>
        <p className="text-lg text-muted-foreground">
          Discussions and resources you've bookmarked for later.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center gap-4 border rounded-lg border-dashed bg-card/10">
        <Inbox className="h-12 w-12 text-muted-foreground/30" />
        <h3 className="text-xl font-semibold">No saved posts yet</h3>
        <p className="text-muted-foreground max-w-sm">
          When you find a post you want to read later, click the bookmark icon and it will show up here.
        </p>
      </div>
    </div>
  )
}
