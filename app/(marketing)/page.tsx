import Link from 'next/link'
import {
  Zap,
  Palette,
  Shield,
  Layout,
  FormInput,
  Blocks,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { FEATURES_DATA, SITE_CONFIG } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Palette,
  Shield,
  Layout,
  FormInput,
  Blocks,
}

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="container mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-24 text-center md:py-32">
        <Badge variant="secondary" className="gap-1">
          <Zap className="h-3 w-3" />
          Next.js 16 + Tailwind CSS v4
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          빠르게 시작하는
          <br />
          <span className="text-primary">웹 개발 기반</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          {SITE_CONFIG.description}. 검증된 라이브러리로 구성된 프로덕션급 스타터킷으로
          바로 시작하세요.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              대시보드 보기 <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">시작하기</Link>
          </Button>
        </div>
      </section>

      <Separator />

      {/* Features */}
      <section className="container mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <Badge variant="outline">기능</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            모든 것이 준비되어 있습니다
          </h2>
          <p className="max-w-xl text-muted-foreground">
            처음부터 만들 필요 없이, 검증된 구조 위에서 바로 개발을 시작하세요.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES_DATA.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <Card key={feature.title} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    {Icon && <Icon className="h-5 w-5 text-primary" />}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </section>

      <Separator />

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            지금 바로 시작하세요
          </h2>
          <p className="max-w-xl opacity-90">
            보일러플레이트 설정에 시간을 낭비하지 마세요. 이 스타터킷을 클론하고 바로
            중요한 것에 집중하세요.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/register">무료로 시작 <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link href="/dashboard">데모 보기</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
