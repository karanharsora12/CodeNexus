"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  href?: string;
}

export function NavItem({ icon, label, href = "#" }: NavItemProps) {
  const pathname = usePathname();
  const active =
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "w-full justify-start gap-3 rounded-lg h-10 px-3 transition-colors",
        active
          ? "bg-primary/10 font-semibold text-primary hover:bg-primary/15 hover:text-primary"
          : "text-muted-foreground font-normal hover:bg-muted/60 hover:text-foreground",
      )}
    >
      {icon}
      {label}
    </Link>
  );
}
