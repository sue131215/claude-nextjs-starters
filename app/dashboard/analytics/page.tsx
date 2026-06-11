import { BarChart3, TrendingUp, Users, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const stats = [
  { label: '페이지뷰', value: '284,291', change: '+14.2%', icon: Eye, positive: true },
  { label: '순방문자', value: '48,204', change: '+7.1%', icon: Users, positive: true },
  { label: '평균 체류 시간', value: '3분 42초', change: '-2.3%', icon: BarChart3, positive: false },
  { label: '전환율', value: '3.24%', change: '+0.8%', icon: TrendingUp, positive: true },
]

const topPages = [
  { path: '/', views: 92_103, change: '+12%' },
  { path: '/dashboard', views: 48_210, change: '+8%' },
  { path: '/login', views: 31_540, change: '-3%' },
  { path: '/register', views: 18_920, change: '+22%' },
  { path: '/dashboard/analytics', views: 9_320, change: '+41%' },
]

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">분석</h1>
        <p className="text-muted-foreground">트래픽 및 사용자 행동 데이터를 확인하세요.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <Badge
                  variant={stat.positive ? 'default' : 'destructive'}
                  className="mt-1 px-1 py-0 text-xs"
                >
                  {stat.change}
                </Badge>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>인기 페이지</CardTitle>
          <CardDescription>최근 30일 기준 방문 수 상위 페이지입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {topPages.map((page) => (
              <div key={page.path} className="flex items-center justify-between">
                <span className="font-mono text-sm">{page.path}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground">
                    {page.views.toLocaleString()}회
                  </span>
                  <Badge variant="outline" className="text-xs">
                    {page.change}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
