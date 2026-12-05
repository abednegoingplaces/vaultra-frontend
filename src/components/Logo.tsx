export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
        <rect x="3" y="5" width="26" height="22" rx="5" fill="#6366f1" />
        <circle cx="16" cy="16" r="5.5" fill="none" stroke="#0b0d12" strokeWidth="2.5" />
        <path d="M16 10.5v2.5M16 19v2.5M10.5 16h2.5M19 16h2.5" stroke="#0b0d12" strokeWidth="2" />
      </svg>
      <span className="text-lg font-semibold tracking-tight">Vaultra</span>
    </div>
  )
}
