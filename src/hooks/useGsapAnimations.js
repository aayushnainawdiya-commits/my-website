import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Registers all reveal / parallax / clip animations once the DOM is painted.
 * Uses data attributes so sections stay declarative:
 *   [data-reveal]            → fade + rise
 *   [data-reveal="line"]     → small rule grows
 *   [data-parallax="0.12"]   → vertical parallax on scroll
 *   [data-clip]              → clip-path image reveal
 *   [data-stagger] > *       → children stagger in
 */
export function useGsapAnimations(deps = []) {
  const ctxRef = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(
          '[data-reveal], [data-stagger] > *, [data-clip], .reveal-item',
          { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
        )
        return
      }

      // ---- fade + rise ----
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const isLine = el.dataset.reveal === 'line'
        gsap.fromTo(
          el,
          { opacity: 0, y: isLine ? 0 : 26, scaleX: isLine ? 0 : 1, transformOrigin: 'left center' },
          {
            opacity: 1,
            y: 0,
            scaleX: 1,
            duration: isLine ? 1.1 : 0.95,
            ease: 'power3.out',
            delay: parseFloat(el.dataset.delay || '0'),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        )
      })

      // ---- stagger groups ----
      gsap.utils.toArray('[data-stagger]').forEach((group) => {
        const items = group.querySelectorAll(':scope > *')
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: parseFloat(group.dataset.stagger || '0.09'),
            scrollTrigger: { trigger: group, start: 'top 84%', once: true },
          }
        )
      })

      // ---- clip-path image reveals ----
      gsap.utils.toArray('[data-clip]').forEach((wrap) => {
        const media = wrap.querySelector('img') || wrap
        const tl = gsap.timeline({
          scrollTrigger: { trigger: wrap, start: 'top 86%', once: true },
        })
        tl.fromTo(
          wrap,
          { clipPath: 'inset(12% 12% 12% 12%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power3.out' }
        ).fromTo(
          media,
          { scale: 1.18 },
          { scale: 1, duration: 1.5, ease: 'power3.out' },
          0
        )
      })

      // ---- parallax ----
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const depth = parseFloat(el.dataset.parallax || '0.12')
        const travel = 120 * depth * 2
        gsap.fromTo(
          el,
          { y: -travel / 2 },
          {
            y: travel / 2,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('[data-parallax-parent]') || el.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.1,
            },
          }
        )
      })
    })

    ctxRef.current = ctx
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    window.addEventListener('load', () => ScrollTrigger.refresh())

    return () => {
      clearTimeout(t)
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ctxRef
}
