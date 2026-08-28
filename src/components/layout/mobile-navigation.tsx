"use client";

import * as React from "react";
import {
  Menu,
  Search,
  Home,
  Compass,
  MessageSquare,
  Bell,
  Code2,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function MobileNavigation({ children }: { children?: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" />}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle navigation menu</span>
      </SheetTrigger>
      <SheetContent side="left" className="w-[300px] p-0">
        <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
        <div className="flex h-14 items-center border-b px-4">
          <div className="flex items-center gap-2 font-bold text-lg text-primary">
            <Code2 className="h-6 w-6" />
            <span>DevNexus</span>
          </div>
        </div>
        <div className="h-[calc(100vh-3.5rem)] overflow-y-auto">
          {children}
        </div>
      </SheetContent>
    </Sheet>
  );
}
