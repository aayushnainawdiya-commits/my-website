/**
 * Shared smooth-scroll helper. Every in-page link routes through here so
 * behaviour stays identical whether Lenis is active or native scrolling is used.
 */
export const scrollToId = (target, opts = {}) => {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return
  const lenis = window.__lenis
  if (lenis && typeof lenis.scrollTo === 'function') {
    lenis.scrollTo(el, { offset: -72, duration: 1.35, ...opts })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - 72
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }
}

export function HashLink({ href, children, className = '', onClick, ...rest }) {
  const handle = (e) => {
    if (href && href.startsWith('#')) {
      e.preventDefault()
      scrollToId(href)
      if (window.history?.replaceState) window.history.replaceState(null, '', href)
    }
    onClick?.(e)
  }
  return (
    <a href={href} onClick={handle} className={className} {...rest}>
      {children}
    </a>
  )
}
