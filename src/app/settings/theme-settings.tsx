"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { id: "light", label: "Light", icon: Sun, description: "Light mode" },
  { id: "dark", label: "Dark", icon: Moon, description: "Dark mode" },
  { id: "system", label: "System", icon: Monitor, description: "Follow device setting" },
] as const;

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex gap-2">
        {themes.map((t) => (
          <div
            key={t.id}
            className="flex h-20 w-24 flex-col items-center justify-center gap-1.5 rounded-xl border border-border/60 bg-muted/30"
          >
            <div className="size-5 animate-pulse rounded bg-muted" />
            <div className="h-3 w-12 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      {themes.map((t) => {
        const Icon = t.icon;
        const isActive = theme === t.id;
        return (
          <button
            key={t.id}
            onClick={() => setTheme(t.id)}
            className={cn(
              "flex h-20 w-24 flex-col items-center justify-center gap-1.5 rounded-xl border-2 transition-all duration-150",
              isActive
                ? "border-primary bg-primary/5 text-primary"
                : "border-border/60 bg-card text-muted-foreground hover:border-border hover:bg-muted/30",
            )}
          >
            <Icon className="size-5" />
            <span className="text-xs font-medium">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
