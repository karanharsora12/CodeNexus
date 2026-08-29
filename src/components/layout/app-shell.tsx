import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { LeftSidebar } from "./left-sidebar";
import { RightSidebar } from "./right-sidebar";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="mx-auto grid w-full max-w-[1920px] flex-1 grid-cols-1 gap-5 px-4 md:grid-cols-[220px_minmax(0,1fr)] md:px-5 lg:grid-cols-[235px_minmax(0,1fr)] lg:gap-6 lg:px-6 xl:grid-cols-[235px_minmax(0,1fr)_320px] xl:gap-7">
        <aside className="hidden w-[220px] shrink-0 md:block lg:w-[280px]">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)]">
            <LeftSidebar />
          </div>
        </aside>

        <main className="min-w-0 w-full py-6">{children}</main>

        <aside className="hidden w-[320px] shrink-0 xl:block">
          <div className="sticky top-[4.5rem] self-start">
            <RightSidebar />
          </div>
        </aside>
      </div>
    </div>
  );
}
