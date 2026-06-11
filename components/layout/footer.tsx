import Link from 'next/link'
import { Layers, Code2, Globe } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { SITE_CONFIG } from '@/lib/constants'

const footerLinks = [
  { label: '홈', href: '/' },
  { label: '대시보드', href: '/dashboard' },
  { label: '로그인', href: '/login' },
]

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Layers className="h-4 w-4 text-primary" />
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="GitHub"
            >
              <Code2 className="h-4 w-4" />
            </Link>
            <Link
              href="https://example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Website"
            >
              <Globe className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
