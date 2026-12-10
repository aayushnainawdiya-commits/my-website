import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Eyebrow } from './Text'
import { steps, testimonials } from '../data/site'
import Photo from './Photo'
import { Quote, ChevronLeft, ChevronRight, Check } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div data-reveal>
              <Eyebrow light>How It Works</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.5rem)] font-light leading-[1.02] tracking-[-0.03em] text-ivory"
            >
              Four steps.<br />
              <span className="italic text-bronze">No guesswork.</span>
            </h2>
          </div>
          <p data-reveal data-delay="0.16" className="max-w-[40ch] text-[15px] leading-relaxed text-white/60 lg:col-span-5 lg:col-start-8 lg:pt-3">
            Most studios hand you a mood board and disappear. We stay in the room — from the first sketch to
            the day your keys come back.
          </p>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-sm bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              className="group relative flex flex-col bg-charcoal p-7 transition-colors duration-500 hover:bg-[#211e1b] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-[13px] tracking-wide text-bronze">{s.n}</span>
                <StepIcon name={s.icon} />
              </div>

              <h3 className="mt-8 font-serif text-[22px] font-light leading-tight tracking-[-0.01em] text-ivory">
                {s.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">{s.desc}</p>

              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-[10.5px] uppercase tracking-caps text-white/40">
                <Check size={11} className="text-bronze" aria-hidden="true" />
                {s.detail}
              </div>

              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-bronze transition-transform duration-700 ease-editorial group-hover:scale-x-100" />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function StepIcon({ name }) {
  const paths = {
    MessageSquare: <><path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" /></>,
    Users: <><circle cx="9" cy="8" r="3.2" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16.5 5.4a3.2 3.2 0 0 1 0 5.2M18.5 14.6A5.2 5.2 0 0 1 21.5 20" /></>,
    Compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></>,
    Sparkles: <><path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.4l-1.6-4.6L6 9.2l4.4-1.6z" /><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></>,
  }
  return (
    <span className="grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/70 transition-all duration-500 group-hover:border-bronze/50 group-hover:text-bronze">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths[name] || paths.Sparkles}
      </svg>
    </span>
  )
}

/* ------------------------------------------------------------------ */

export function Testimonials() {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '6%'])
  const t = testimonials[i]

  const go = (dir) => setI((v) => (v + dir + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" ref={ref} className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div data-reveal>
              <Eyebrow>Client Voices</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.2rem)] font-light leading-[1.03] tracking-[-0.03em]"
            >
              The proof is <span className="italic text-bronze">the living room.</span>
            </h2>

            <div className="mt-8 flex items-center gap-3" data-reveal data-delay="0.16">
              <button
                type="button"
                onClick={() => go(-1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={17} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 text-charcoal transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                aria-label="Next testimonial"
              >
                <ChevronRight size={17} />
              </button>
              <span className="ml-2 font-serif text-[13px] text-stone">
                {String(i + 1).padStart(2, '0')} <span className="text-charcoal/25">/</span>{' '}
                {String(testimonials.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* slider card */}
          <div className="lg:col-span-7">
            <div className="relative">
              <Quote
                size={54}
                strokeWidth={0.9}
                className="absolute -left-1 -top-6 z-10 text-bronze/40 sm:-left-6 sm:-top-8"
                aria-hidden="true"
              />
              <div
                className="relative grid overflow-hidden rounded-sm border border-charcoal/10 bg-beige sm:grid-cols-[0.9fr_1.1fr]"
                aria-live="polite"
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto">
                  <motion.div
                    key={t.image}
                    style={{ y }}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.9, ease }}
                    className="absolute inset-0"
                  >
                    <Photo
                      id={t.image}
                      width={900}
                      widths={[420, 720, 900]}
                      sizes="(max-width: 640px) 92vw, 40vw"
                      alt={`${t.name}'s project`}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </div>

                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease }}
                  className="flex flex-col justify-between gap-8 p-7 sm:p-9"
                >
                  <blockquote className="font-serif text-[clamp(1.1rem,2vw,1.4rem)] font-light leading-[1.45] tracking-[-0.01em] text-charcoal">
                    “{t.quote}”
                  </blockquote>
                  <figcaption>
                    <div className="h-px w-full bg-charcoal/10" />
                    <p className="mt-4 text-[14px] font-medium text-charcoal">{t.name}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-caps text-stone">{t.location}</p>
                  </figcaption>
                </motion.div>
              </div>

              {/* progress dots */}
              <div className="mt-5 flex gap-1.5">
                {testimonials.map((item, idx) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setI(idx)}
                    aria-label={`Show testimonial ${idx + 1}`}
                    aria-current={idx === i}
                    className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${
                      idx === i ? 'bg-bronze' : 'bg-charcoal/15 hover:bg-charcoal/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
