import type { Metadata } from 'next'
import { RegisterForm } from '@/components/forms/register-form'

export const metadata: Metadata = {
  title: '회원가입',
  description: '새 계정을 만드세요',
}

export default function RegisterPage() {
  return <RegisterForm />
}
