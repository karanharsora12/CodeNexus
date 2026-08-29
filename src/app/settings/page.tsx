import { getSession } from "@/lib/auth-utils";
import {
  Settings,
  LogOut,
  User,
  Bell,
  Palette,
  Shield,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { LogoutButton } from "./logout-button";
import { ThemeSettings } from "./theme-settings";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings - DevNexus",
  description: "Manage your account settings and preferences.",
};

const settingsSections = [
  {
    title: "Account",
    icon: User,
    items: [
      {
        label: "Profile",
        description: "Manage your name, email, and avatar",
        href: "/profile",
      },
    ],
  },
];

export default async function SettingsPage() {
  const session = await getSession();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:gap-7">
      {/* Header */}
      <section className="flex flex-col gap-1.5 pb-1">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary">
            <Settings className="size-5" />
          </span>
          Settings
        </h1>
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
          Manage your account settings and preferences.
        </p>
      </section>

      {/* Settings Sections */}
      <div className="flex flex-col gap-6 pb-10">
        {/* Appearance - Interactive */}
        <section>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-md bg-muted text-muted-foreground">
              <Palette className="size-4" />
            </span>
            <h2 className="text-base font-bold text-foreground">Appearance</h2>
          </div>
          <div className="rounded-xl border border-border/60 bg-card p-4">
            <p className="mb-3 text-sm font-medium text-foreground">Theme</p>
            <ThemeSettings />
          </div>
        </section>

        {/* Link Sections */}
        {settingsSections.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.title}>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid size-7 place-items-center rounded-md bg-muted text-muted-foreground">
                  <Icon className="size-4" />
                </span>
                <h2 className="text-base font-bold text-foreground">
                  {section.title}
                </h2>
              </div>
              <div className="divide-y divide-border/40 rounded-xl border border-border/60 bg-card">
                {section.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex items-center justify-between px-4 py-3 transition-colors hover:bg-muted/30"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-foreground" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Session */}
        <section>
          <div className="mb-3 flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-md bg-destructive/10 text-destructive">
              <LogOut className="size-4" />
            </span>
            <h2 className="text-base font-bold text-foreground">Session</h2>
          </div>
          <div className="rounded-xl border border-border/60 bg-card p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">
                  Sign out of your account
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {session
                    ? `Signed in as ${session.email}`
                    : "No active session"}
                </p>
              </div>
              <LogoutButton />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
