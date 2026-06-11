import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { UserPlus } from 'lucide-react'

const users = [
  { name: '김민준', email: 'kim@example.com', role: '관리자', status: '활성', joined: '2026-01-15' },
  { name: '이서연', email: 'lee@example.com', role: '편집자', status: '활성', joined: '2026-02-20' },
  { name: '박도현', email: 'park@example.com', role: '뷰어', status: '비활성', joined: '2026-03-05' },
  { name: '최지아', email: 'choi@example.com', role: '편집자', status: '활성', joined: '2026-04-11' },
  { name: '정우진', email: 'jung@example.com', role: '뷰어', status: '활성', joined: '2026-05-03' },
  { name: '한소희', email: 'han@example.com', role: '뷰어', status: '대기', joined: '2026-06-09' },
]

const roleVariant: Record<string, 'default' | 'secondary' | 'outline'> = {
  관리자: 'default',
  편집자: 'secondary',
  뷰어: 'outline',
}

const statusVariant: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  활성: 'default',
  비활성: 'destructive',
  대기: 'secondary',
}

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">사용자</h1>
          <p className="text-muted-foreground">등록된 사용자를 관리하세요.</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          사용자 초대
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>전체 사용자</CardTitle>
          <CardDescription>총 {users.length}명의 사용자가 등록되어 있습니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>가입일</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={roleVariant[user.role]} className="text-xs">
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.joined}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[user.status]} className="text-xs">
                      {user.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
