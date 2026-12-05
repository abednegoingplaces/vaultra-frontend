import Link from 'next/link'
import { REPO_BACKEND, REPO_FRONTEND } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-4xl flex-wrap gap-x-4 gap-y-1 px-4 py-4 text-xs text-muted">
        <Link href="/privacy" className="hover:text-ink">Privacy</Link>
        <Link href="/terms" className="hover:text-ink">Terms</Link>
        <span>Source code:</span>
        <a href={REPO_FRONTEND} className="underline underline-offset-2 hover:text-ink">frontend (Next.js)</a>
        <a href={REPO_BACKEND} className="underline underline-offset-2 hover:text-ink">backend (FastAPI)</a>
      </div>
    </footer>
  )
}
