import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Your files',
  description: 'Your uploaded files, sorted into photos, videos, documents and other.',
  alternates: { canonical: '/files' },
  robots: { index: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
