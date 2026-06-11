import type { NavItem, SidebarItem, MetricCard, ActivityItem } from '@/types'

export const SITE_CONFIG = {
  name: 'StarterKit',
  description: '빠르게 웹 개발을 시작할 수 있는 모던 Next.js 스타터킷',
  url: 'https://example.com',
  version: '1.0.0',
}

export const NAV_ITEMS: NavItem[] = [
  { label: '홈', href: '/' },
  { label: '기능', href: '/#features' },
  { label: '대시보드', href: '/dashboard' },
  { label: '로그인', href: '/login' },
]

export const DASHBOARD_NAV_ITEMS: SidebarItem[] = [
  { label: '개요', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: '분석', href: '/dashboard/analytics', icon: 'BarChart3' },
  { label: '사용자', href: '/dashboard/users', icon: 'Users' },
  { label: '설정', href: '/dashboard/settings', icon: 'Settings' },
]

export const FEATURES_DATA = [
  {
    icon: 'Zap',
    title: '빠른 개발',
    description:
      'Next.js 16 App Router와 Tailwind CSS v4로 즉시 개발을 시작하세요. 보일러플레이트 걱정 없이 비즈니스 로직에 집중하세요.',
  },
  {
    icon: 'Palette',
    title: '다크모드 지원',
    description:
      'next-themes로 구현된 완벽한 다크/라이트 모드. 시스템 설정을 자동으로 감지하고 사용자 선호를 기억합니다.',
  },
  {
    icon: 'Shield',
    title: '타입 안전성',
    description:
      'TypeScript strict 모드와 Zod 스키마 검증으로 런타임 에러를 컴파일 타임에 잡아냅니다.',
  },
  {
    icon: 'Layout',
    title: '완성된 레이아웃',
    description:
      '마케팅 페이지, 인증 페이지, 대시보드까지 실전에서 바로 쓸 수 있는 레이아웃이 모두 준비되어 있습니다.',
  },
  {
    icon: 'FormInput',
    title: '폼 처리',
    description:
      'react-hook-form과 Zod로 검증이 완벽하게 통합된 폼 예제를 바로 활용하세요. 리렌더링 최소화로 성능도 뛰어납니다.',
  },
  {
    icon: 'Blocks',
    title: 'shadcn/ui 컴포넌트',
    description:
      '30개 이상의 접근성이 완벽한 UI 컴포넌트가 기본 포함. Radix UI 기반으로 커스터마이징도 자유롭습니다.',
  },
]

export const DASHBOARD_METRICS: MetricCard[] = [
  { title: '총 사용자', value: '12,345', change: 12.5, unit: '명', icon: 'Users' },
  { title: '월 매출', value: '₩4,820,000', change: 8.2, unit: '', icon: 'TrendingUp' },
  { title: '활성 세션', value: '1,429', change: -3.1, unit: '건', icon: 'Activity' },
  { title: '전환율', value: '3.24', change: 0.8, unit: '%', icon: 'Target' },
]

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: '1',
    description: '신규 사용자 kim@example.com 가입',
    timestamp: '방금 전',
    status: 'success',
  },
  {
    id: '2',
    description: '결제 처리 실패 — 카드 오류',
    timestamp: '5분 전',
    status: 'error',
  },
  {
    id: '3',
    description: '시스템 백업 완료',
    timestamp: '1시간 전',
    status: 'info',
  },
  {
    id: '4',
    description: 'API 응답 시간 임계값 초과',
    timestamp: '2시간 전',
    status: 'warning',
  },
  {
    id: '5',
    description: '배포 v1.2.3 완료',
    timestamp: '3시간 전',
    status: 'success',
  },
]
