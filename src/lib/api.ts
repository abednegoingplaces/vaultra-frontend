// ── Vaultra API client ──────────────────────────────────────────────────
// The one place that talks to the FastAPI backend. Pages import from here
// and never call fetch() against the backend themselves.

export const API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE || 'https://vaultra-backend-3myk.onrender.com'
).replace(/\/$/, '')

// ── Types (match the backend's response shapes) ─────────────────────────
export type Category = 'photo' | 'video' | 'document' | 'other'

export interface User {
  id: string
  email: string
  created_at: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

export interface VaultFile {
  id: string
  filename: string
  size_bytes: number
  content_type: string
  category: Category
  status: 'pending' | 'uploaded'
  created_at: string
}

export interface FileList {
  files: VaultFile[]
  total: number
  limit: number
  offset: number
}

// ── Token storage (browser only) ────────────────────────────────────────
const TOKEN_KEY = 'vaultra_token'
const USER_KEY = 'vaultra_user'

export const tokenStore = {
  get(): string | null {
    if (typeof window === 'undefined') return null
    return localStorage.getItem(TOKEN_KEY)
  },
  getUser(): User | null {
    if (typeof window === 'undefined') return null
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
    } catch {
      return null
    }
  },
  set(token: string, user: User) {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },
}

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

// ── Core request helper ─────────────────────────────────────────────────
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (init.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  const token = tokenStore.get()
  if (token) headers.set('Authorization', `Bearer ${token}`)

  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, headers })
  } catch {
    throw new ApiError(
      'Could not reach the server. It may be waking up — try again in a few seconds.',
      0,
    )
  }

  if (res.status === 204) return undefined as T
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    // Backend errors look like {"error": "...", "detail": "..."}
    throw new ApiError(data.detail || `Request failed (${res.status})`, res.status)
  }
  return data as T
}

// ── Upload straight to Backblaze B2 with progress ───────────────────────
// fetch() can't report upload progress, so this uses XMLHttpRequest.
function putWithProgress(
  url: string,
  file: File,
  contentType: string,
  onProgress: (percent: number) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url)
    xhr.setRequestHeader('Content-Type', contentType)
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new ApiError(`Upload to storage failed (${xhr.status})`, xhr.status))
    xhr.onerror = () => reject(new ApiError('Upload to storage failed (network)', 0))
    xhr.send(file)
  })
}

// ── Endpoints ───────────────────────────────────────────────────────────
export const api = {
  signup: (email: string, password: string) =>
    request<AuthResponse>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  login: (email: string, password: string) =>
    request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  me: () => request<User>('/auth/me'),

  listFiles: (category?: Category) =>
    request<FileList>(`/files?limit=100${category ? `&category=${category}` : ''}`),

  downloadUrl: (id: string) =>
    request<{ download_url: string; filename: string }>(`/files/${id}/download`),

  deleteFile: (id: string) => request<void>(`/files/${id}`, { method: 'DELETE' }),

  /** The whole upload: ask for a URL, send the bytes to B2, then confirm. */
  async upload(file: File, onProgress: (percent: number) => void): Promise<VaultFile> {
    const contentType = file.type || 'application/octet-stream'
    const slot = await request<{ file_id: string; upload_url: string }>(
      '/files/request-upload',
      {
        method: 'POST',
        body: JSON.stringify({
          filename: file.name,
          size_bytes: file.size,
          content_type: contentType,
        }),
      },
    )
    await putWithProgress(slot.upload_url, file, contentType, onProgress)
    return request<VaultFile>(`/files/${slot.file_id}/confirm`, { method: 'POST' })
  },
}

// ── Small formatting helpers ────────────────────────────────────────────
export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KB', 'MB', 'GB']
  let n = bytes / 1024
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${n.toFixed(n < 10 ? 1 : 0)} ${units[i]}`
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
