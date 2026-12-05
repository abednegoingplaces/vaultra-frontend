'use client'

// The file dashboard: tabs per category, drag-and-drop upload with
// progress, and download / delete for each file.

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/Logo'
import { useAuth } from '@/lib/auth'
import { api, ApiError, formatDate, formatSize, type Category, type VaultFile } from '@/lib/api'

const TABS: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All files' },
  { key: 'photo', label: 'Photos' },
  { key: 'video', label: 'Videos' },
  { key: 'document', label: 'Documents' },
  { key: 'other', label: 'Other' },
]

const ICONS: Record<Category, string> = {
  photo: 'IMG',
  video: 'VID',
  document: 'DOC',
  other: 'FILE',
}

const COLORS: Record<Category, string> = {
  photo: 'bg-emerald-500/15 text-emerald-300',
  video: 'bg-rose-500/15 text-rose-300',
  document: 'bg-sky-500/15 text-sky-300',
  other: 'bg-slate-500/15 text-slate-300',
}

interface UploadState {
  id: number
  name: string
  percent: number
  error?: string
}

export default function FilesPage() {
  const { user, loading, logout } = useAuth()
  const router = useRouter()
  const [tab, setTab] = useState<Category | 'all'>('all')
  const [files, setFiles] = useState<VaultFile[]>([])
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [uploads, setUploads] = useState<UploadState[]>([])
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(1)

  // Not signed in: back to the sign-in page
  useEffect(() => {
    if (!loading && !user) router.replace('/')
  }, [loading, user, router])

  const load = useCallback(async () => {
    try {
      const res = await api.listFiles()
      // Unconfirmed uploads aren't usable, so only show finished ones
      setFiles(res.files.filter((f) => f.status === 'uploaded'))
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout()
        return
      }
      setError(err instanceof Error ? err.message : 'Could not load files')
    } finally {
      setFetching(false)
    }
  }, [logout])

  useEffect(() => {
    if (user) Promise.resolve().then(load)
  }, [user, load])

  async function uploadFiles(list: FileList | null) {
    if (!list) return
    for (const file of Array.from(list)) {
      const id = nextId.current++
      setUploads((u) => [...u, { id, name: file.name, percent: 0 }])
      try {
        const saved = await api.upload(file, (percent) =>
          setUploads((u) => u.map((x) => (x.id === id ? { ...x, percent } : x))),
        )
        setFiles((f) => [saved, ...f])
        setUploads((u) => u.filter((x) => x.id !== id))
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Upload failed'
        setUploads((u) => u.map((x) => (x.id === id ? { ...x, error: message } : x)))
      }
    }
  }

  async function download(file: VaultFile) {
    try {
      const { download_url } = await api.downloadUrl(file.id)
      window.open(download_url, '_blank', 'noopener')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download failed')
    }
  }

  async function remove(file: VaultFile) {
    if (!window.confirm(`Delete "${file.filename}"? This can't be undone.`)) return
    try {
      await api.deleteFile(file.id)
      setFiles((f) => f.filter((x) => x.id !== file.id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed')
    }
  }

  if (loading || !user) {
    return <main className="flex flex-1 items-center justify-center text-slate-500">Loading…</main>
  }

  const shown = tab === 'all' ? files : files.filter((f) => f.category === tab)
  const count = (key: Category | 'all') =>
    key === 'all' ? files.length : files.filter((f) => f.category === key).length
  const totalSize = files.reduce((sum, f) => sum + f.size_bytes, 0)

  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Logo />
          <div className="flex items-center gap-4 text-sm">
            <span className="hidden text-slate-400 sm:inline">{user.email}</span>
            <button
              onClick={() => {
                logout()
                router.replace('/')
              }}
              className="rounded-lg border border-white/10 px-3 py-1.5 text-slate-300 hover:bg-white/5"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Your files</h1>
            <p className="mt-1 text-sm text-slate-400">
              {files.length} {files.length === 1 ? 'file' : 'files'} · {formatSize(totalSize)}
            </p>
          </div>
          <button
            onClick={() => inputRef.current?.click()}
            className="rounded-lg bg-indigo-500 px-4 py-2 font-medium text-white hover:bg-indigo-400"
          >
            Upload files
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              uploadFiles(e.target.files)
              e.target.value = ''
            }}
          />
        </div>

        {/* Drop zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            uploadFiles(e.dataTransfer.files)
          }}
          className={`mt-6 rounded-xl border-2 border-dashed p-6 text-center text-sm transition ${
            dragging ? 'border-indigo-400 bg-indigo-500/10 text-indigo-200' : 'border-white/10 text-slate-500'
          }`}
        >
          Drag files here to upload (up to 100 MB each)
        </div>

        {/* Uploads in progress */}
        {uploads.length > 0 && (
          <ul className="mt-4 space-y-2">
            {uploads.map((u) => (
              <li key={u.id} className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="truncate">{u.name}</span>
                  {u.error ? (
                    <button
                      className="shrink-0 text-slate-400 hover:text-white"
                      onClick={() => setUploads((list) => list.filter((x) => x.id !== u.id))}
                    >
                      Dismiss
                    </button>
                  ) : (
                    <span className="shrink-0 text-slate-400">{u.percent}%</span>
                  )}
                </div>
                {u.error ? (
                  <p className="mt-1 text-red-300">{u.error}</p>
                ) : (
                  <div className="mt-2 h-1.5 overflow-hidden rounded bg-white/10">
                    <div className="h-full bg-indigo-400 transition-all" style={{ width: `${u.percent}%` }} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Tabs */}
        <nav className="mt-8 flex gap-1 overflow-x-auto border-b border-white/10 text-sm">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2 transition ${
                tab === t.key
                  ? 'border-indigo-400 text-white'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {t.label} <span className="text-slate-500">{count(t.key)}</span>
            </button>
          ))}
        </nav>

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {error}{' '}
            <button
              className="underline"
              onClick={() => {
                setFetching(true)
                setError(null)
                load()
              }}
            >
              Try again
            </button>
          </p>
        )}

        {/* File list */}
        {fetching ? (
          <p className="py-16 text-center text-slate-500">Loading your files…</p>
        ) : shown.length === 0 ? (
          <p className="py-16 text-center text-slate-500">
            {files.length === 0 ? 'No files yet. Upload your first one above.' : 'Nothing in this category yet.'}
          </p>
        ) : (
          <ul className="divide-y divide-white/5">
            {shown.map((f) => (
              <li key={f.id} className="flex items-center gap-4 py-3">
                <span className={`w-12 shrink-0 rounded-md py-1.5 text-center font-mono text-[10px] ${COLORS[f.category]}`}>
                  {ICONS[f.category]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate">{f.filename}</p>
                  <p className="text-xs text-slate-500">
                    {formatSize(f.size_bytes)} · {formatDate(f.created_at)}
                  </p>
                </div>
                <button
                  onClick={() => download(f)}
                  className="rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:bg-white/5"
                >
                  Download
                </button>
                <button
                  onClick={() => remove(f)}
                  className="rounded-lg px-3 py-1.5 text-sm text-red-300 hover:bg-red-500/10"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
