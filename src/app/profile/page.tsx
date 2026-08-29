import { getSession } from "@/lib/auth-utils";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Profile",
};
import {
  User,
  Mail,
  Calendar,
  Settings,
  FileText,
  Bookmark,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { db } from "@/lib/db";
import { posts, savedPosts, communities } from "@/lib/db/schema";
import { eq, count } from "drizzle-orm";
import { EditProfileModal } from "@/components/profile/edit-profile-modal";

export default async function ProfilePage() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
        <User className="h-12 w-12 text-muted-foreground/30" />
        <h1 className="text-xl font-semibold">Authentication Required</h1>
        <p className="text-sm text-muted-foreground">
          Please log in to view your profile.
        </p>
      </div>
    );
  }

  // Get user stats
  const [postCount] = await db
    .select({ value: count() })
    .from(posts)
    .where(eq(posts.authorId, user.id));

  const [savedCount] = await db
    .select({ value: count() })
    .from(savedPosts)
    .where(eq(savedPosts.userId, user.id));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Profile Header Card */}
      <section className="overflow-hidden rounded-2xl border border-border/60 bg-card">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent" />

        {/* Profile Info */}
        <div className="relative px-4 pb-4 sm:px-6 sm:pb-6">
          {/* Avatar */}
          <div className="-mt-10 mb-3 sm:-mt-12 sm:mb-4">
            <Avatar className="size-20 ring-4 ring-card sm:size-24">
              <AvatarImage
                src={user.image || "https://github.com/shadcn.png"}
                alt="User"
              />
              <AvatarFallback className="text-xl font-bold sm:text-2xl">
                {user.name?.[0]?.toUpperCase() ||
                  user.email[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name & Email */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                {user.name || "Anonymous User"}
              </h1>
              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="size-4 shrink-0" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>
            <EditProfileModal user={user as any} />
          </div>

          {/* Stats */}
          <div className="mt-4 flex flex-wrap gap-4 border-t border-border/60 pt-4 sm:mt-6 sm:gap-6">
            <div className="flex items-center gap-2">
              <FileText className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {postCount?.value ?? 0}
              </span>
              <span className="text-sm text-muted-foreground">posts</span>
            </div>
            <div className="flex items-center gap-2">
              <Bookmark className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {savedCount?.value ?? 0}
              </span>
              <span className="text-sm text-muted-foreground">saved</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="size-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {communities ? 0 : 0}
              </span>
              <span className="text-sm text-muted-foreground">
                communities
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href="/saved"
          className="group flex items-center gap-4 rounded-xl border border-border/60 bg-card p-4 transition-colors hover:bg-muted/40"
        >
          <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
            <Bookmark className="size-5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Saved Posts</h3>
            <p className="text-xs text-muted-foreground">
              View your bookmarked discussions
            </p>
          </div>
        </a>
        <a
          href="/history"
          className="group flex items-center gap-4 rounded-xl border border-border/60 bg-card p-4 transition-colors hover:bg-muted/40"
        >
          <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
            <Calendar className="size-5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Browsing History
            </h3>
            <p className="text-xs text-muted-foreground">
              Posts you&apos;ve recently viewed
            </p>
          </div>
        </a>
      </section>
    </div>
  );
}
