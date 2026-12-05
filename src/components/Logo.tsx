export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
        <rect x="1" y="1" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="11" cy="11" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M11 7v-2M11 17v-2" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="font-medium">Vaultra</span>
    </div>
  )
}
