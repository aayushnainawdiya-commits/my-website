import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Star } from 'lucide-react'
import { hero } from '../data/site'
import Photo from './Photo'
import { scrollToId } from '../lib/scrollTo'
import { openBrief } from './ConsultationModal'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const veil = useTransform(scrollYProgress, [0, 1], [0.42, 0.72])

  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-charcoal">
      {/* ---------------- Image layer ---------------- */}
      <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0 will-change-transform">
        <Photo
          id={hero.image}
          width={2000}
          widths={[960, 1440, 1920, 2400]}
          sizes="100vw"
          eager
          alt="Sunlit living room with a sculptural sofa, arched window and warm oak flooring"
          className="h-full w-full animate-ken-burns object-cover object-center"
          fetchPriority="high"
        />
        {/* tonal base so a slow photo never shows an empty black screen */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(160deg,#3a332b,#1b1917_55%,#2a241e)]" />
      </motion.div>

      {/* Overlays: gradient + moving veil + grain */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/50" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/65 via-charcoal/10 to-transparent" />
      <motion.div style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-charcoal" />
      <div className="grain pointer-events-none absolute inset-0" />

      {/* ---------------- Frame rules (editorial) ---------------- */}
      <div className="pointer-events-none absolute inset-x-6 top-24 hidden h-px bg-white/15 sm:block" />
      <div className="pointer-events-none absolute bottom-24 left-6 top-24 hidden w-px bg-white/10 sm:block" />
      <div className="pointer-events-none absolute bottom-24 right-6 top-24 hidden w-px bg-white/10 sm:block" />

      {/* ---------------- Content ---------------- */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col justify-end pb-16 sm:pb-20"
      >
        <div className="shell">
          <div className="max-w-[62rem]">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 1.55 }}
              className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-caps text-white/75"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-bronze" />
              {hero.eyebrow}
            </motion.p>

            <h1 className="mt-6 font-serif text-[clamp(2.6rem,8.2vw,6.6rem)] font-light leading-[0.94] tracking-[-0.035em] text-white">
              <Line text="Spaces That" delay={1.65} />
              <Line text="Tell Your" delay={1.78} />
              <Line text="Story." delay={1.91} italic />
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease, delay: 2.15 }}
              className="mt-8 flex flex-col gap-8 border-t border-white/15 pt-7 sm:flex-row sm:items-end sm:justify-between"
            >
              <p className="max-w-[38ch] text-[15px] leading-relaxed text-white/75">
                {hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openBrief}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[13px] font-medium text-charcoal transition-all duration-500 ease-editorial hover:bg-bronze hover:text-white"
                >
                  Book a Consultation
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('#projects')
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/35 px-6 py-3.5 text-[13px] font-medium text-white transition-all duration-500 ease-editorial hover:bg-white/10"
                >
                  View Our Work
                </a>
              </div>
            </motion.div>

            {/* mini stats */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2.45 }}
              className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-3"
            >
              {hero.stats.map((s) => (
                <div key={s.label} className="flex items-baseline gap-2">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-[22px] leading-none text-white">
                    {s.value}
                    {s.suffix}
                  </dd>
                  <span className="text-[11px] uppercase tracking-caps text-white/50">{s.label}</span>
                </div>
              ))}
              <span className="hidden items-center gap-1.5 text-[11px] text-white/60 sm:flex">
                <Star size={12} className="fill-bronze text-bronze" aria-hidden="true" />
                4.9 average client rating
              </span>
            </motion.dl>
          </div>
        </div>
      </motion.div>

      {/* ---------------- Scroll indicator ---------------- */}
      <motion.a
        href="#services"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('#services')
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.7, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-white/60 transition-colors hover:text-white sm:flex"
        aria-label="Scroll to services"
      >
        <span className="text-[9.5px] uppercase tracking-caps">Scroll</span>
        <span className="relative flex h-11 w-[22px] items-start justify-center rounded-full border border-white/35">
          <span className="mt-1.5 h-1.5 w-1.5 animate-scroll-dot rounded-full bg-white" />
        </span>
      </motion.a>

      {/* Side label */}
      <div className="absolute right-7 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 text-[9.5px] uppercase tracking-caps text-white/40 xl:block">
        Est. 2006 — Bengaluru
      </div>

      {/* Floating consultation chip (mobile-friendly) */}
      <motion.button
        type="button"
        onClick={openBrief}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.9, duration: 0.8, ease }}
        className="absolute bottom-7 right-6 z-20 flex items-center gap-2.5 rounded-full bg-bronze px-5 py-3 text-[12px] font-medium text-white shadow-[0_18px_40px_-18px_rgba(169,131,92,0.9)] transition-all duration-500 ease-editorial hover:bg-bronze-deep sm:hidden"
      >
        <ArrowDown size={14} className="animate-drift" aria-hidden="true" />
        Free Consultation
      </motion.button>
    </section>
  )
}

function Line({ text, delay, italic = false }) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: '110%', rotate: 3 }}
        animate={{ y: '0%', rotate: 0 }}
        transition={{ duration: 1.25, ease, delay }}
        className={`block will-change-transform ${italic ? 'italic text-bronze' : ''}`}
        style={italic ? { paddingRight: '0.08em' } : undefined}
      >
        {text}
      </motion.span>
    </span>
  )
}
