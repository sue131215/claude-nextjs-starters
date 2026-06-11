import Link from 'next/link'
import { Layers } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'
import type { WithChildren } from '@/types'

export default function AuthLayout({ children }: WithChildren) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 px-4">
      <div className="mb-8 flex flex-col items-center gap-2">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <Layers className="h-6 w-6 text-primary" />
          <span>{SITE_CONFIG.name}</span>
        </Link>
      </div>
      <div className="w-full max-w-sm">{children}</div>
    </div>
  )
}
