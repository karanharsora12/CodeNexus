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
import { buttonVariants } from "@/components/ui/button"
import { NavItem } from "./nav-item"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { db } from "@/lib/db"
import { categories } from "@/lib/db/schema"
import { asc } from "drizzle-orm"


function NavGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="py-1.5">
      <h4 className="px-3 text-[11px] font-semibold tracking-wider text-muted-foreground/70 mb-2 uppercase">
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

  const categoryHue = (name: string) => {
    let hash = 0
    for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
    return hash % 360
  }

  return (
    <div className={`flex flex-col ${mobile ? 'h-full' : 'h-[calc(100vh-88px)]'}`}>
      <div className="flex-1 overflow-y-auto px-2.5 py-3">
        <div className="space-y-4">
          <NavGroup title="Main">
            <NavItem icon={<Home className="h-4 w-4 shrink-0" />} label="Home" href="/" />
            <NavItem icon={<TrendingUp className="h-4 w-4 shrink-0" />} label="Popular" href="/popular" />
            <NavItem icon={<Compass className="h-4 w-4 shrink-0" />} label="Explore" href="/explore" />
          </NavGroup>
          
          <NavGroup title="Communities">
            <NavItem icon={<Users className="h-4 w-4 shrink-0" />} label="My Communities" href="/communities" />
            <NavItem icon={<Globe className="h-4 w-4 shrink-0" />} label="All Communities" href="/communities" />
          </NavGroup>
          
          <NavGroup title="Personal">
            <NavItem icon={<User className="h-4 w-4 shrink-0" />} label="My Profile" href="/profile" />
            <NavItem icon={<Bookmark className="h-4 w-4 shrink-0" />} label="Saved" href="/saved" />
            <NavItem icon={<History className="h-4 w-4 shrink-0" />} label="History" href="/history" />
          </NavGroup>
          
          <NavGroup title="Discover">
            {dbCategories.map(cat => {
              const IconComponent = iconMap[cat.icon] || Globe;
              const hue = categoryHue(cat.name)
              return <NavItem key={cat.id} icon={<IconComponent className="h-4 w-4 shrink-0" style={{ color: `hsl(${hue} 72% 52%)` }} />} label={cat.name} href={`/category/${cat.name.toLowerCase()}`} />
            })}
          </NavGroup>
        </div>
      </div>
      
      <div className="p-2.5 mt-auto border-t bg-background/95 backdrop-blur">
        <NavItem icon={<Settings className="h-4 w-4 shrink-0" />} label="Settings" href="/settings" />
        <NavItem icon={<HelpCircle className="h-4 w-4 shrink-0" />} label="Help" href="/help" />
      </div>
    </div>
  )
}
