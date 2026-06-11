export type Theme = 'light' | 'dark' | 'system'

export type NavItem = {
  label: string
  href: string
  icon?: string
  external?: boolean
}

export type SidebarItem = NavItem & {
  children?: NavItem[]
}

export type WithChildren = {
  children: React.ReactNode
}

export type WithClassName = {
  className?: string
}

export type MetricCard = {
  title: string
  value: string | number
  change: number
  unit?: string
  icon?: string
}

export type ActivityItem = {
  id: string
  description: string
  timestamp: string
  status: 'success' | 'warning' | 'error' | 'info'
}
