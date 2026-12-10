import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'framer-motion'
import { Eyebrow } from './Text'
import { reasons, stats } from '../data/site'

/* Animated counter */
export function Counter({ to, suffix = '', duration = 1.8, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setValue(to)
      return
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  )
}

export default function WhyUs() {
  return (
    <section id="about" className="relative bg-beige py-24 sm:py-32">
      <div className="shell">
        {/* Stats band */}
        <div className="grid gap-px overflow-hidden rounded-sm bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="bg-ivory p-7 sm:p-8"
            >
              <div className="font-serif text-[clamp(2.2rem,4vw,3rem)] font-light leading-none tracking-[-0.03em] text-charcoal">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-[13px] font-medium text-charcoal">{s.label}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-caps text-stone">{s.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div data-reveal>
              <Eyebrow>Why KK Interior & Exterior</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(1.9rem,4.2vw,3.1rem)] font-light leading-[1.04] tracking-[-0.03em]"
            >
              Craft you can audit,<br />
              <span className="italic text-bronze">people you can call.</span>
            </h2>
            <p data-reveal data-delay="0.16" className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-graphite/75">
              We are a studio of 40 — designers, engineers and site leads on one payroll. That is why the
              drawing, the quote and the finished room actually match.
            </p>

            <a href="#gallery" data-reveal data-delay="0.22" className="btn btn-outline mt-8">
              See the detail work
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-sm bg-charcoal/10 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-8%' }}
                  transition={{ duration: 0.65, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative bg-ivory p-6 transition-colors duration-500 hover:bg-sand/50 sm:p-7"
                >
                  <span className="text-[11px] uppercase tracking-caps text-bronze">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-[18px] font-normal leading-snug text-charcoal">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-graphite/70">{r.desc}</p>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bronze/60 transition-transform duration-700 ease-editorial group-hover:scale-x-100" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
