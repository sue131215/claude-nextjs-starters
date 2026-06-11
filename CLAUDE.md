# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev      # 개발 서버 시작 (Turbopack, .next/dev 에 출력)
npm run build    # 프로덕션 빌드 (기본값: Turbopack)
npm run start    # 프로덕션 서버 시작
npm run lint     # ESLint 직접 실행 (Next.js 16에서 next lint 제거됨)
```

테스트 러너는 구성되지 않았습니다.

## 아키텍처

### 라우트 그룹

각각 별도의 레이아웃 파일을 가진 세 가지 레이아웃 컨텍스트:

| 그룹 | 경로 | 레이아웃 |
|---|---|---|
| `(marketing)` | `/`, `/#features` | `Header` + `Footer` |
| `(auth)` | `/login`, `/register`, `/forgot-password` | 중앙 정렬 카드, 내비게이션 없음 |
| `dashboard` | `/dashboard/**` | `Sidebar` + `DashboardHeader` |

### 프로바이더 스택

`providers/index.tsx`가 앱 전체를 감쌈 (`app/layout.tsx`에 마운트):  
`ThemeProvider` → `TooltipProvider` → `Toaster`

### 컴포넌트 레이어

- `components/ui/` — shadcn/ui 프리미티브 (직접 수정 금지; `shadcn` CLI로 재생성)
- `components/layout/` — 마케팅 레이아웃 구성 요소 (`Header`, `Footer`, `NavLinks`, `MobileNav`, `ThemeToggle`)
- `components/dashboard/` — 대시보드 레이아웃 구성 요소 (`Sidebar`, `SidebarNav`, `DashboardHeader`)
- `components/forms/` — `react-hook-form` + `zod` + shadcn `<Form>`을 조합한 폼 페이지

### 공유 데이터

- `lib/constants.ts` — `SITE_CONFIG`, `NAV_ITEMS`, `DASHBOARD_NAV_ITEMS`, 피처 카피, 목업 메트릭/액티비티 데이터
- `types/index.ts` — `NavItem`, `SidebarItem`, `MetricCard`, `ActivityItem`, `WithChildren`, `WithClassName`
- `lib/utils.ts` — `cn()` (clsx + tailwind-merge)

### 경로 별칭

`@/*`는 프로젝트 루트로 해석됨 (예: `@/components/ui/button`).

### 아이콘 패턴

아이콘은 상수에 문자열 이름으로 저장되고, 각 컴포넌트의 로컬 `iconMap`을 통해 `LucideIcon`으로 변환됨 (`components/dashboard/sidebar-nav.tsx` 참조). 새 아이콘 추가 시 해당 컴포넌트의 `iconMap`을 함께 업데이트할 것.

**lucide-react v1.17.0**: 브랜드 아이콘(`Github`, `Twitter` 등)이 없음. `Code2`, `Globe` 등으로 대체.

### 폼 패턴

Zod 스키마 정의 → `zodResolver`와 함께 `useForm` → `components/ui/form`의 shadcn `<Form>`, `<FormField>`, `<FormItem>`, `<FormLabel>`, `<FormControl>`, `<FormMessage>`로 렌더링.

## Next.js 16 주요 변경 사항

**Next.js 관련 코드 작성 전, 반드시 `node_modules/next/dist/docs/`를 먼저 읽을 것.**

이 코드베이스에 영향을 주는 주요 변경 사항:

- **`params`와 `searchParams`가 Promise.** 반드시 `await` 사용. 전역 타입 헬퍼 사용 가능 (import 불필요):
  ```tsx
  export default async function Page(props: PageProps<'/blog/[slug]'>) {
    const { slug } = await props.params
  }
  ```

- **`next lint` 제거.** `eslint`를 직접 실행 (`npm run lint`). `next build`는 더 이상 린트를 실행하지 않음.

- **`middleware.ts` → `proxy.ts`.** 파일명과 내보내기 함수명을 `proxy`로 변경. `proxy`에서는 `edge` 런타임 미지원.

- **Parallel routes에 `default.js` 필수.** 모든 `@slot`에 명시적인 `default.js`가 없으면 빌드 실패.

- **`revalidateTag`에 두 번째 인자 필요** (`cacheLife` 프로파일, 예: `'max'`). 단일 인자 형태는 deprecated.

- **Turbopack이 기본값.** `next dev`와 `next build` 모두 Turbopack 사용. 개발 출력은 `.next/dev`에 저장 (`.next`와 분리).
