'use client'

// Public intro page. Signed-in visitors go straight to /files.

import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { SiteFooter } from '@/components/SiteFooter'
import { useAuth } from '@/lib/auth'

const SAMPLE = [
  { badge: 'IMG', color: 'bg-[#e4ede6] text-[#2f5a3a]', name: 'graduation-photo.jpg', meta: '3.2 MB' },
  { badge: 'DOC', color: 'bg-[#e2e8ef] text-[#2e4a66]', name: 'lease-agreement.pdf', meta: '418 KB' },
  { badge: 'VID', color: 'bg-[#f1e4e0] text-[#7a3b2c]', name: 'match-highlights.mp4', meta: '64 MB' },
  { badge: 'FILE', color: 'bg-[#e9e6e0] text-[#57534c]', name: 'project-backup.zip', meta: '12 MB' },
]

export default function Home() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) router.replace('/files')
  }, [loading, user, router])

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Logo />
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/login" className="rounded-md px-3 py-1.5 hover:bg-black/5">
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-md bg-accent px-3 py-1.5 font-medium text-white hover:bg-accent-dark"
            >
              Create account
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12">
        <div className="grid gap-12 md:grid-cols-[1fr_340px] md:items-start">
          <section>
            <h1 className="text-3xl font-semibold leading-tight">
              Vaultra is a private place to keep your files.
            </h1>
            <p className="mt-4 text-muted">
              Make an account, upload photos, videos and documents, and download them
              from any device later. Vaultra sorts each file into photos, videos,
              documents or other, and other users can&apos;t see your files.
            </p>

            <h2 className="mt-10 font-semibold">How it works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">
              <li>You pick a file. The server checks its size and type and gives your browser a short-lived upload link.</li>
              <li>Your browser sends the file straight to Backblaze B2 cloud storage, so the file never passes through the Vaultra server.</li>
              <li>To download, Vaultra gives you a link that only works for 15 minutes.</li>
            </ol>

            <h2 className="mt-10 font-semibold">Good to know</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
              <li>Files can be up to 100 MB each.</li>
              <li>It runs on free hosting, so the first page load after a quiet spell can take up to a minute.</li>
              <li>Vaultra is a portfolio project. Don&apos;t store anything sensitive in it.</li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark"
              >
                Create an account
              </Link>
              <Link href="/login" className="rounded-md border border-line px-4 py-2 text-sm hover:bg-black/5">
                Log in
              </Link>
            </div>
          </section>

          <aside>
            <p className="mb-2 text-xs text-muted">What your file list looks like</p>
            <div className="rounded-md border border-line bg-white p-4" aria-hidden>
              <div className="flex gap-3 border-b border-line pb-2 text-xs text-muted">
                <span className="text-ink">All files 4</span>
                <span>Photos 1</span>
                <span>Videos 1</span>
                <span>Documents 1</span>
              </div>
              <ul className="divide-y divide-line">
                {SAMPLE.map((f) => (
                  <li key={f.name} className="flex items-center gap-3 py-2.5">
                    <span className={`w-10 shrink-0 rounded py-1 text-center font-mono text-[10px] ${f.color}`}>
                      {f.badge}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm">{f.name}</span>
                    <span className="text-xs text-muted">{f.meta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
