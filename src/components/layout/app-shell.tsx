import { ReactNode } from "react"
import { Navbar } from "./navbar"
import { LeftSidebar } from "./left-sidebar"
import { RightSidebar } from "./right-sidebar"

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 w-full max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr] lg:grid-cols-[240px_1fr] xl:grid-cols-[240px_1fr_300px] gap-6 px-4 md:px-6 lg:px-8 pt-6">
        <aside className="hidden md:block lg:w-[240px]">
          <div className="sticky top-[88px]">
            <LeftSidebar />
          </div>
        </aside>
        
        <main className="w-full min-w-0 pb-16">
          {children}
        </main>
        
        <aside className="hidden xl:block w-[300px]">
          <div className="sticky top-[88px]">
            <RightSidebar />
          </div>
        </aside>
      </div>
    </div>
  )
}
