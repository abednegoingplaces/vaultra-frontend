'use client'

// Sign in / sign up. Signed-in users go straight to their files.

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/lib/auth'

export default function Home() {
  const { user, loading, login, signup } = useAuth()
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!loading && user) router.replace('/files')
  }, [loading, user, router])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setBusy(true)
    try {
      if (mode === 'login') await login(email, password)
      else await signup(email, password)
      router.replace('/files')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="grid w-full max-w-5xl items-center gap-12 md:grid-cols-2">
        <section>
          <Logo />
          <h1 className="mt-8 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Your files, <span className="text-indigo-400">only yours.</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-400">
            Upload photos, videos and documents. Vaultra sorts them for you, and every
            file goes straight to private cloud storage. Nobody else can see them.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-slate-400">
            <li>• Private to your account, with expiring download links</li>
            <li>• Sorted into photos, videos, documents and other</li>
            <li>• Uploads go directly to storage, with a live progress bar</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-6 flex rounded-lg bg-white/5 p-1 text-sm">
            {(['login', 'signup'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m)
                  setError(null)
                }}
                className={`flex-1 rounded-md py-2 transition ${
                  mode === m ? 'bg-indigo-500 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {m === 'login' ? 'Log in' : 'Create account'}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="space-y-4">
            <label className="block">
              <span className="text-sm text-slate-400">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-indigo-400"
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-400">Password</span>
              <input
                type="password"
                required
                minLength={mode === 'signup' ? 8 : undefined}
                maxLength={72}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-indigo-400"
              />
              {mode === 'signup' && (
                <span className="mt-1 block text-xs text-slate-500">At least 8 characters.</span>
              )}
            </label>

            {error && (
              <p role="alert" className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-lg bg-indigo-500 py-2.5 font-medium text-white transition hover:bg-indigo-400 disabled:opacity-60"
            >
              {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
            </button>
            <p className="text-center text-xs text-slate-500">
              The server sleeps when idle, so the first request can take up to a minute.
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}
