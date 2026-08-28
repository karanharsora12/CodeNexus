import { ReactNode } from "react"
import { Navbar } from "./navbar"
import { LeftSidebar } from "./left-sidebar"
import { RightSidebar } from "./right-sidebar"

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <div className="grid w-full flex-1 grid-cols-1 gap-5 pl-2 pr-4 pb-16 pt-5 md:grid-cols-[220px_minmax(0,1fr)] md:pl-2 md:pr-5 md:pt-6 lg:grid-cols-[235px_minmax(0,1fr)] lg:gap-6 lg:pl-3 lg:pr-6 xl:grid-cols-[235px_minmax(0,1fr)_320px] xl:gap-7 xl:pl-4 xl:pr-7 2xl:pl-4 2xl:pr-8">
        <aside className="hidden w-[220px] md:block lg:w-[235px]">
          <div className="sticky top-[88px]">
            <LeftSidebar />
          </div>
        </aside>

        <main className="min-w-0 w-full">
          {children}
        </main>

        <aside className="hidden w-[320px] xl:block">
          <div className="sticky top-[88px]">
            <RightSidebar />
          </div>
        </aside>
      </div>
    </div>
  )
}
