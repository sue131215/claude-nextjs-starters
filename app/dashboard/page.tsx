import {
  Users,
  TrendingUp,
  Activity,
  Target,
  TrendingDown,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DASHBOARD_METRICS, ACTIVITY_ITEMS } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  Users,
  TrendingUp,
  Activity,
  Target,
}

const statusConfig = {
  success: { label: '성공', variant: 'default' as const },
  error: { label: '오류', variant: 'destructive' as const },
  warning: { label: '경고', variant: 'secondary' as const },
  info: { label: '정보', variant: 'outline' as const },
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">개요</h1>
        <p className="text-muted-foreground">서비스 현황을 한눈에 확인하세요.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_METRICS.map((metric) => {
          const Icon = metric.icon ? iconMap[metric.icon] : null
          const isPositive = metric.change >= 0

          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {metric.value}
                  {metric.unit && (
                    <span className="ml-1 text-sm font-normal text-muted-foreground">
                      {metric.unit}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-1">
                  {isPositive ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-destructive" />
                  )}
                  <Badge
                    variant={isPositive ? 'default' : 'destructive'}
                    className="px-1 py-0 text-xs"
                  >
                    {isPositive ? '+' : ''}{metric.change}%
                  </Badge>
                  <span className="text-xs text-muted-foreground">지난 달 대비</span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Two-column grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Feed */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>최근 이벤트 및 알림 목록입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {ACTIVITY_ITEMS.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        item.status === 'success'
                          ? 'bg-green-500'
                          : item.status === 'error'
                            ? 'bg-destructive'
                            : item.status === 'warning'
                              ? 'bg-yellow-500'
                              : 'bg-blue-500'
                      }`}
                    />
                    <span className="text-sm">{item.description}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={statusConfig[item.status].variant} className="text-xs">
                      {statusConfig[item.status].label}
                    </Badge>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {item.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>빠른 실행</CardTitle>
            <CardDescription>자주 사용하는 작업을 빠르게 실행하세요.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="outline" className="w-full justify-start">
              <Users className="mr-2 h-4 w-4" />
              사용자 초대
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Activity className="mr-2 h-4 w-4" />
              보고서 생성
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Target className="mr-2 h-4 w-4" />
              목표 설정
            </Button>
            <Separator className="my-1" />
            <Button className="w-full justify-start">
              <TrendingUp className="mr-2 h-4 w-4" />
              분석 보기
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Table */}
      <Card>
        <CardHeader>
          <CardTitle>최근 사용자</CardTitle>
          <CardDescription>최근 가입한 사용자 목록입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>가입일</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                { name: '김민준', email: 'kim@example.com', date: '2026-06-11', status: '활성' },
                { name: '이서연', email: 'lee@example.com', date: '2026-06-10', status: '활성' },
                { name: '박도현', email: 'park@example.com', date: '2026-06-09', status: '비활성' },
                { name: '최지아', email: 'choi@example.com', date: '2026-06-08', status: '활성' },
              ].map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell className="text-muted-foreground">{user.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={user.status === '활성' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Skeleton preview */}
          <div className="mt-4 border-t pt-4">
            <p className="mb-3 text-xs text-muted-foreground">로딩 스켈레톤 예시:</p>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-12" />
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
