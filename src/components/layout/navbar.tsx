import {
  Code2,
  Search,
  Bell,
  Plus,
  Home,
  TrendingUp,
  Compass,
  User,
  Settings,
  LogOut,
  History,
  ChevronDown,
  Bookmark,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "../theme-toggle";
import { MobileNavigation } from "./mobile-navigation";
import { LeftSidebar } from "./left-sidebar";
import { getSession } from "@/lib/auth-utils";
import { AuthModal } from "@/components/auth/auth-modal";
import { UserMenu } from "./user-menu";
import { SearchBar } from "./search-bar";

export async function Navbar() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-full w-full max-w-[1920px] items-center gap-3 px-4 md:px-5 lg:px-6">
        {/* Mobile Menu */}
        <MobileNavigation>
          <LeftSidebar />
        </MobileNavigation>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 mr-2">
          <span className="hidden text-xl font-bold tracking-tight text-foreground sm:block">
            DevNexus
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 ml-1 md:flex">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/popular"
            className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            Popular
          </Link>
          <Link
            href="/explore"
            className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            Explore
          </Link>
        </nav>

        {/* Search */}
        <SearchBar />

        {/* Right Actions */}
        <div className="flex items-center gap-2 ml-auto md:ml-2">
          <Button
            variant="ghost"
            size="icon"
            render={<Link href="/search" />}
            className="md:hidden shrink-0 text-muted-foreground"
          >
            <Search className="size-5" />
            <span className="sr-only">Search</span>
          </Button>
          <ThemeToggle />

          {session ? (
            <>
              {/* Create */}
              <Button
                variant="default"
                size="sm"
                className="hidden gap-1.5 rounded-full px-4 py-2 h-9 md:flex"
                render={<Link href="/post/new" />}
              >
                <Plus className="size-4" />
                <span>Create</span>
              </Button>

              {/* User Menu */}
              <UserMenu user={session} />
            </>
          ) : (
            <AuthModal />
          )}
        </div>
      </div>
    </header>
  );
}
