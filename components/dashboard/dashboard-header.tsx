import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Separator } from '@/components/ui/separator'

export function DashboardHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background px-6">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">대시보드</span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Separator orientation="vertical" className="h-6" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium">
            U
          </div>
        </div>
      </div>
    </header>
  )
}
