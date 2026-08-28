import * as React from "react"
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
  TerminalSquare,
  Cpu,
  Layers,
  Code
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { db } from "@/lib/db"
import { categories } from "@/lib/db/schema"
import { asc } from "drizzle-orm"

interface NavItemProps {
  icon: React.ElementType
  label: string
  active?: boolean
  href?: string
}

function NavItem({ icon: Icon, label, active, href = "#" }: NavItemProps) {
  return (
    <Link 
      href={href}
      className={cn(
        buttonVariants({ variant: active ? "secondary" : "ghost" }), 
        `w-full justify-start gap-3 h-10 px-3 ${active ? "font-medium" : "text-muted-foreground font-normal hover:text-foreground"}`
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  )
}

function NavGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="py-2">
      <h4 className="px-3 text-xs font-semibold tracking-wider text-muted-foreground/70 mb-2 uppercase">
        {title}
      </h4>
      <div className="space-y-0.5">
        {children}
      </div>
    </div>
  )
}

const iconMap: Record<string, React.ElementType> = {
  TerminalSquare,
  Code,
  Layers,
  Cpu,
  Globe
}

export async function LeftSidebar({ mobile = false }: { mobile?: boolean }) {
  // Fetch categories from the database
  const dbCategories = await db.select().from(categories).orderBy(asc(categories.order));

  return (
    <div className={`flex flex-col ${mobile ? 'h-full' : 'h-[calc(100vh-88px)]'}`}>
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="space-y-4">
          <NavGroup title="Main">
            <NavItem icon={Home} label="Home" href="/" active />
            <NavItem icon={TrendingUp} label="Popular" href="/popular" />
            <NavItem icon={Compass} label="Explore" href="/explore" />
          </NavGroup>
          
          <NavGroup title="Communities">
            <NavItem icon={Users} label="My Communities" href="/communities" />
            <NavItem icon={Globe} label="All Communities" href="/communities" />
          </NavGroup>
          
          <NavGroup title="Personal">
            <NavItem icon={User} label="My Profile" href="/profile" />
            <NavItem icon={Bookmark} label="Saved" href="/saved" />
            <NavItem icon={History} label="History" href="/history" />
          </NavGroup>
          
          <NavGroup title="Discover">
            {dbCategories.map(cat => {
              const IconComponent = iconMap[cat.icon] || Globe;
              return <NavItem key={cat.id} icon={IconComponent} label={cat.name} href={`/category/${cat.name.toLowerCase()}`} />
            })}
          </NavGroup>
        </div>
      </div>
      
      <div className="p-3 mt-auto border-t bg-background/95 backdrop-blur">
        <NavItem icon={Settings} label="Settings" href="/settings" />
        <NavItem icon={HelpCircle} label="Help" href="/help" />
      </div>
    </div>
  )
}
