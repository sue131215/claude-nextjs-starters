import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">설정</h1>
        <p className="text-muted-foreground">계정 및 서비스 설정을 관리하세요.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>프로필</CardTitle>
          <CardDescription>이름과 이메일 주소를 변경할 수 있습니다.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">이름</Label>
            <Input id="name" defaultValue="김민준" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">이메일</Label>
            <Input id="email" type="email" defaultValue="kim@example.com" />
          </div>
          <Button className="w-fit">변경사항 저장</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>알림</CardTitle>
          <CardDescription>수신할 알림 유형을 선택하세요.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {[
            { id: 'email-notify', label: '이메일 알림', description: '중요 업데이트를 이메일로 받습니다.' },
            { id: 'activity-notify', label: '활동 알림', description: '계정 활동 내역을 알립니다.' },
            { id: 'marketing-notify', label: '마케팅 알림', description: '신기능 및 프로모션 소식을 받습니다.' },
          ].map((item, i, arr) => (
            <div key={item.id}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <Switch id={item.id} defaultChecked={i < 2} />
              </div>
              {i < arr.length - 1 && <Separator className="mt-4" />}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-destructive">위험 구역</CardTitle>
          <CardDescription>되돌릴 수 없는 작업입니다. 신중하게 진행하세요.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">계정 삭제</Button>
        </CardContent>
      </Card>
    </div>
  )
}
