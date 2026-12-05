import type { Metadata } from 'next'
import { AuthForm } from '@/components/AuthForm'

export const metadata: Metadata = {
  title: 'Log in',
  description: 'Log in to Vaultra to see, upload and download your files.',
  alternates: { canonical: '/login' },
}

export default function LoginPage() {
  return <AuthForm initialMode="login" />
}
