import { getSession } from "@/lib/auth-utils"
import { History, FileText } from "lucide-react"

export default async function HistoryPage() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <History className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="text-2xl font-bold">Authentication Required</h1>
        <p className="text-muted-foreground">Please log in to view your browsing history.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <History className="h-8 w-8 text-primary" /> Browsing History
        </h1>
        <p className="text-lg text-muted-foreground">
          Posts and communities you've recently viewed.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center py-24 text-center gap-4 border rounded-lg border-dashed bg-card/10">
        <FileText className="h-12 w-12 text-muted-foreground/30" />
        <h3 className="text-xl font-semibold">Your history is empty</h3>
        <p className="text-muted-foreground max-w-sm">
          You haven't viewed any discussions recently. Go explore the feed to fill this up!
        </p>
      </div>
    </div>
  )
}
