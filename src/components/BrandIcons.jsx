/** Lightweight brand marks — Lucide dropped brand icons, so these are drawn inline. */
export function InstagramMark({ size = 15, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function LinkedinMark({ size = 15, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5V17M7.5 7.4v.1" />
      <path d="M11.5 17v-3.6a2.4 2.4 0 0 1 4.8 0V17" />
    </svg>
  )
}

export function XMark({ size = 15, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  )
}

export function PinterestMark({ size = 15, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 20l2.2-7.4M11.2 9.4c.4-.8 1.2-1.3 2.1-1.3 1.5 0 2.5 1 2.5 2.6 0 2-1.1 3.6-2.7 3.6-.9 0-1.6-.6-1.5-1.5" />
    </svg>
  )
}
