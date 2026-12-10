import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Editorial curtain — the studio mark reveals, then the page lifts.
 * It is time-boxed: whatever happens, the curtain always lifts.
 */
export default function Preloader({ onDone }) {
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hold = reduce ? 250 : 1450
    // body must never stay locked, even if an animation is interrupted
    document.body.style.overflow = 'hidden'

    const t1 = setTimeout(() => setGone(true), hold)
    const t2 = setTimeout(() => {
      document.body.style.overflow = ''
      onDone?.()
    }, hold + 750)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      document.body.style.overflow = ''
    }
  }, [onDone])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-charcoal"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="overflow-hidden px-6">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
              className="flex items-baseline gap-3"
            >
              <span className="font-serif text-[clamp(1.9rem,5.5vw,3.2rem)] font-light tracking-[-0.02em] text-ivory">
                KK
              </span>
               <span className="whitespace-nowrap text-[10px] uppercase tracking-caps text-bronze">
                Interior &amp; Exterior
              </span>
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="mt-5 h-px w-[min(320px,70vw)] origin-left bg-bronze/40"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-5 text-[9.5px] uppercase tracking-caps text-white/35"
          >
                        Interior &amp; Exterior Design · Est. 2022
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
