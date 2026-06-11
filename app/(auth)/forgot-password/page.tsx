import type { Metadata } from 'next'
import { ForgotPasswordForm } from '@/components/forms/forgot-password-form'

export const metadata: Metadata = {
  title: '비밀번호 찾기',
  description: '비밀번호 재설정 링크를 이메일로 받으세요',
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
