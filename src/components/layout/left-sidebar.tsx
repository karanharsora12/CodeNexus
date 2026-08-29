import * as React from "react";
import {
  Home,
  TrendingUp,
  Compass,
  Users,
  Globe,
  User,
  Bookmark,
  History,
  Settings,
  HelpCircle,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { NavItem } from "./nav-item";
import { NavGroup } from "./nav-group";
import { getSession } from "@/lib/auth-utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

function Divider() {
  return <div className="my-2 mx-3 h-px bg-border/60" />;
}

export async function LeftSidebar() {
  const session = await getSession();

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-2 py-4">
        {/* Main Navigation */}
        <div className="space-y-0.5">
          <NavItem
            icon={<Home className="size-5 shrink-0" />}
            label="Home"
            href="/"
          />
          <NavItem
            icon={<TrendingUp className="size-5 shrink-0" />}
            label="Popular"
            href="/popular"
          />
          <NavItem
            icon={<Compass className="size-5 shrink-0" />}
            label="Explore"
            href="/explore"
          />
        </div>

        <Divider />

        {/* Communities */}
        <NavGroup title="Communities">
          <NavItem
            icon={<Users className="size-5 shrink-0" />}
            label="My Communities"
            href="/communities"
          />
          <NavItem
            icon={<Globe className="size-5 shrink-0" />}
            label="All Communities"
            href="/communities"
          />
        </NavGroup>

        <Divider />

        {/* Personal */}
        <NavGroup title="Personal">
          <NavItem
            icon={<User className="size-5 shrink-0" />}
            label="My Profile"
            href="/profile"
          />
          <NavItem
            icon={<Bookmark className="size-5 shrink-0" />}
            label="Saved"
            href="/saved"
          />
          <NavItem
            icon={<History className="size-5 shrink-0" />}
            label="History"
            href="/history"
          />
        </NavGroup>

        <Divider />

        {/* Other */}
        <NavGroup title="Other" defaultOpen={false}>
          <NavItem
            icon={<Settings className="size-5 shrink-0" />}
            label="Settings"
            href="/settings"
          />
          <NavItem
            icon={<HelpCircle className="size-5 shrink-0" />}
            label="Help"
            href="/help"
          />
        </NavGroup>
      </div>

      {/* Bottom User Section */}
      {session && (
        <div className="border-t px-3 py-3">
          <Link
            href="/profile"
            className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted/60"
          >
            <Avatar className="size-8">
              <AvatarImage
                src={session.image || "https://github.com/shadcn.png"}
                alt="User"
              />
              <AvatarFallback className="text-xs">
                {session.name?.[0]?.toUpperCase() ||
                  session.email[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium leading-tight text-foreground">
                {session.name || "User"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                View profile
              </p>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
