import type { Metadata } from 'next'
import { AuthForm } from '@/components/AuthForm'

export const metadata: Metadata = {
  title: 'Create an account',
  description: 'Create a free Vaultra account to store your photos, videos and documents privately.',
  alternates: { canonical: '/signup' },
}

export default function SignupPage() {
  return <AuthForm initialMode="signup" />
}
