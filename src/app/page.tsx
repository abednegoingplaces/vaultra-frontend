'use client'

// Sign in or create an account. Signed-in users go straight to /files.

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/lib/auth'

const input =
  'mt-1 w-full rounded-md border border-line bg-white px-3 py-2 outline-none focus:border-accent'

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
      <div className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-6 text-2xl font-semibold">
          {mode === 'login' ? 'Log in' : 'Create an account'}
        </h1>
        <p className="mt-1 text-sm text-muted">
          Store your files privately. Only you can see them.
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block text-sm">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
            />
          </label>
          <label className="block text-sm">
            Password
            <input
              type="password"
              required
              minLength={mode === 'signup' ? 8 : undefined}
              maxLength={72}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
            {mode === 'signup' && (
              <span className="mt-1 block text-xs text-muted">At least 8 characters.</span>
            )}
          </label>

          {error && (
            <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-md bg-accent py-2 text-sm font-medium text-white hover:bg-accent-dark disabled:opacity-60"
          >
            {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-sm text-muted">
          {mode === 'login' ? 'No account yet? ' : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login')
              setError(null)
            }}
            className="text-accent underline underline-offset-2"
          >
            {mode === 'login' ? 'Create one' : 'Log in'}
          </button>
        </p>
        <p className="mt-8 text-xs text-muted">
          The server sleeps when nobody is using it, so the first request can take up to a minute.
        </p>
      </div>
    </main>
  )
}
