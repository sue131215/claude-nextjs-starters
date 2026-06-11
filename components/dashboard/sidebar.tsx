import Link from 'next/link'
import { Layers } from 'lucide-react'
import { SidebarNav } from '@/components/dashboard/sidebar-nav'
import { Separator } from '@/components/ui/separator'
import { SITE_CONFIG } from '@/lib/constants'

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-sidebar md:flex">
      <div className="flex h-16 items-center px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Layers className="h-5 w-5 text-sidebar-primary" />
          <span className="text-sidebar-foreground">{SITE_CONFIG.name}</span>
        </Link>
      </div>
      <Separator />
      <div className="flex-1 overflow-y-auto py-4">
        <SidebarNav />
      </div>
      <Separator />
      <div className="p-4">
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <div className="h-8 w-8 rounded-full bg-sidebar-primary/20 flex items-center justify-center text-xs font-medium text-sidebar-primary">
            U
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-sidebar-foreground">사용자</span>
            <span className="text-xs text-sidebar-foreground/60">user@example.com</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
