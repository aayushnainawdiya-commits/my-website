import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'


export default function Cursor() {
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [grow, setGrow] = useState(false)
  const [label, setLabel] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    setEnabled(true)

    const target = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf = 0
    let running = false
    let lastHover = false

    const render = () => {
      ring.x += (target.x - ring.x) * 0.18
      ring.y += (target.y - ring.y) * 0.18
      const el = ringRef.current
      if (el) el.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      // stop the loop once the ring has caught up and stays caught up
      if (Math.abs(target.x - ring.x) < 0.2 && Math.abs(target.y - ring.y) < 0.2) {
        running = false
        return
      }
      raf = requestAnimationFrame(render)
    }

    const kick = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(render)
    }

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      setVisible(true)
      const el = e.target instanceof Element ? e.target.closest('a, button, [data-cursor]') : null
      const hovered = Boolean(el)
      if (hovered !== lastHover) {
        lastHover = hovered
        setGrow(hovered)
        setLabel(hovered ? el.getAttribute('data-cursor-label') || '' : '')
      }
      kick()
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    // Some browsers suspend rAF in background tabs — repaint on return.
    const onFocus = () => kick()

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('blur', onLeave)
    window.addEventListener('focus', onFocus)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('blur', onLeave)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  if (!enabled) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden overflow-hidden lg:block">
      <div
        ref={ringRef}
        className={`absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bronze/50 transition-[width,height,background-color,border-color,opacity] duration-300 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${grow ? 'h-14 w-14 border-transparent bg-bronze/25' : 'h-8 w-8'}`}
        style={{ willChange: 'transform' }}
      >
        <AnimatePresence>
          {label && grow && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 grid place-items-center whitespace-nowrap text-[8px] font-medium uppercase tracking-caps text-bronze-deep"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}