import * as React from "react";
import { Code2, Search, Bell, MessageSquare, Plus } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "../theme-toggle";
import { MobileNavigation } from "./mobile-navigation";
import { LeftSidebar } from "./left-sidebar";
import { getSession } from "@/lib/auth-utils";
import { AuthModal } from "@/components/auth/auth-modal";

export async function Navbar() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-4 md:px-6 lg:px-8 max-w-[1920px] mx-auto w-full gap-4">
        <MobileNavigation>
          <LeftSidebar />
        </MobileNavigation>

        <div className="flex items-center gap-2 font-bold text-xl text-primary md:w-[240px] md:shrink-0 hidden md:flex">
          <Code2 className="h-7 w-7" />
          <span className="tracking-tight">DevNexus</span>
        </div>

        <div className="flex-1 flex items-center justify-center max-w-2xl mx-auto hidden md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search communities, posts, developers..."
              className="w-full pl-9 bg-muted/50 border-none rounded-full focus-visible:ring-1 focus-visible:bg-background transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 flex-1 md:flex-none md:w-[300px]">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>

          <ThemeToggle />

          {session ? (
            <>
              <Button
                variant="default"
                className="hidden md:flex gap-2 rounded-full"
                render={<Link href="/post/new" />}
                nativeButton={false}
              >
                <Plus className="h-4 w-4" />
                <span>Create</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex rounded-full"
              >
                <MessageSquare className="h-5 w-5" />
                <span className="sr-only">Messages</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:flex rounded-full"
              >
                <Bell className="h-5 w-5" />
                <span className="sr-only">Notifications</span>
              </Button>

              <form
                action={async () => {
                  "use server";
                  const { clearSession } = await import("@/lib/auth-utils");
                  await clearSession();
                }}
              >
                <Button
                  variant="ghost"
                  className="hidden sm:flex rounded-full h-8"
                  type="submit"
                >
                  Sign out
                </Button>
              </form>

              <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-transparent transition-all hover:ring-primary/20">
                <AvatarImage
                  src={session.image || "https://github.com/shadcn.png"}
                  alt="User"
                />
                <AvatarFallback>
                  {session.name?.[0]?.toUpperCase() ||
                    session.email[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </>
          ) : (
            <AuthModal />
          )}
        </div>
      </div>
    </header>
  );
}
