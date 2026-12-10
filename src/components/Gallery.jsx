import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Plus } from 'lucide-react'
import { Eyebrow } from './Text'
import { gallery, img } from '../data/site'
import Photo from './Photo'
import { scrollToId } from '../lib/scrollTo'

const aspect = {
  short: 'aspect-[4/3]',
  mid: 'aspect-[3/4]',
  tall: 'aspect-[2/3]',
}

export default function Gallery() {
  const [active, setActive] = useState(null)

  // lightbox: Esc closes, and the page behind it must not scroll
  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  return (
    <section id="gallery" className="relative overflow-hidden bg-beige py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div data-reveal>
              <Eyebrow>Inspiration Gallery</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 max-w-[16ch] font-serif text-[clamp(2rem,4.6vw,3.5rem)] font-light leading-[1.02] tracking-[-0.03em]"
            >
              Rooms we keep coming back to.
            </h2>
          </div>
          <p data-reveal data-delay="0.16" className="max-w-[34ch] text-[14.5px] leading-relaxed text-graphite/75 md:pb-2">
            Details from recent projects — light, texture and joinery. Tap any frame to see it full size.
          </p>
        </div>

        {/* Masonry via CSS columns keeps the mixed aspect ratios honest */}
        <div className="mt-14 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 [column-fill:_balance]">
          {gallery.map((item, i) => (
            <figure
              key={item.image}
              className="group relative mb-4 break-inside-avoid sm:mb-5"
              data-clip
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`View ${item.title}, ${item.place}`}
                className={`relative block w-full overflow-hidden bg-sand ${aspect[item.span] || aspect.mid}`}
              >
                <Photo
                  id={item.image}
                  width={900}
                  widths={[420, 720, 900, 1200]}
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  alt={`${item.title} interior in ${item.place}`}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-[1.06]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between p-4 text-left opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
                  <span>
                    <span className="block font-serif text-[17px] leading-tight text-white">{item.title}</span>
                    <span className="mt-0.5 block text-[10.5px] uppercase tracking-caps text-white/65">
                      {item.place}
                    </span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur">
                    <Plus size={14} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('#projects')
            }}
            className="btn btn-outline"
          >
            Explore featured projects
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal/92 p-4 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={gallery[active].title}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-charcoal"
              aria-label="Close image"
            >
              <X size={18} />
            </button>
            <motion.figure
              initial={{ scale: 0.96, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[86vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={img(gallery[active].image, 1600, 80)}
                alt={`${gallery[active].title}, ${gallery[active].place}`}
                className="mx-auto max-h-[76vh] w-auto object-contain"
              />
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-white/70">
                <span className="font-serif text-lg text-white">{gallery[active].title}</span>
                <span className="text-[10.5px] uppercase tracking-caps">{gallery[active].place}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
