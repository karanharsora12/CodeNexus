import { getSession } from "@/lib/auth-utils"
import { User, Mail, Calendar, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"

export default async function ProfilePage() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <User className="h-16 w-16 text-muted-foreground/30" />
        <h1 className="text-2xl font-bold">Authentication Required</h1>
        <p className="text-muted-foreground">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 w-full max-w-3xl mx-auto xl:mx-0">
      <div className="flex flex-col gap-2 pb-2 border-b border-border/60">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-6 p-6 border rounded-lg bg-card/50 backdrop-blur">
          <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-3xl font-bold">
            {user.name ? user.name.charAt(0).toUpperCase() : <User className="h-10 w-10" />}
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold">{user.name || "Anonymous User"}</h2>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>{user.email}</span>
            </div>
          </div>
          <div className="ml-auto flex items-start h-full">
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" /> Edit Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
