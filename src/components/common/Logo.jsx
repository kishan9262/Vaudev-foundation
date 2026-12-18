export function Logo({ className = 'h-11 w-11' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#176B45" />
      <path
        d="M17 20h9.2L32 42.5 37.8 20H47"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="16" r="4.5" fill="#F4A340" />
    </svg>
  )
}
