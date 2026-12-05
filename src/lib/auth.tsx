'use client'

// ── Global sign-in state ────────────────────────────────────────────────
// Wraps the app (see layout.tsx). Restores the user from localStorage,
// checks the token with /auth/me, and exposes login / signup / logout.

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api, tokenStore, type User } from '@/lib/api'

interface AuthValue {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // localStorage only exists in the browser, so restore after the first render
  useEffect(() => {
    async function restore() {
      if (!tokenStore.get()) return
      const cached = tokenStore.getUser()
      if (cached) setUser(cached)
      try {
        setUser(await api.me())
      } catch {
        tokenStore.clear()
        setUser(null)
      }
    }
    Promise.resolve()
      .then(restore)
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login(email, password)
    tokenStore.set(res.access_token, res.user)
    setUser(res.user)
  }, [])

  const signup = useCallback(async (email: string, password: string) => {
    const res = await api.signup(email, password)
    tokenStore.set(res.access_token, res.user)
    setUser(res.user)
  }, [])

  const logout = useCallback(() => {
    tokenStore.clear()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
