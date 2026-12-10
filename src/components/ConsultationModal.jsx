import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Check, ArrowLeft } from 'lucide-react'
import { cities } from '../data/site'

export const OPEN_BRIEF_EVENT = 'atelier:open-brief'

/** Open the consultation brief from anywhere:  openBrief()  */
export const openBrief = () => window.dispatchEvent(new Event(OPEN_BRIEF_EVENT))

const propertyTypes = ['1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Villa', 'Office']
const budgets = ['Under ₹5L', '₹5–10L', '₹10–20L', '₹20–40L', '₹40L+']

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  city: '',
  type: '',
  requirements: '',
  budget: '',
}

/**
 * Full-screen consultation brief. Opens on page load (once per session) and
 * every time any CTA that asks for a consultation is used.
 */
export default function ConsultationModal() {
  const [open, setOpen] = useState(false)
  const [entered, setEntered] = useState(false) // first-visit gate: show welcome vs form
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const dialogRef = useRef(null)
  const lastFocus = useRef(null)

  /* ---------- open on first visit ---------- */
  useEffect(() => {
    const onOpen = () => {
      lastFocus.current = document.activeElement
      setEntered(true)
      setSent(false)
      setOpen(true)
    }
    window.addEventListener(OPEN_BRIEF_EVENT, onOpen)

    let seen = false
    try {
      seen = sessionStorage.getItem('atelier-brief-seen') === '1'
    } catch {
      seen = false
    }
    let t
    if (!seen) {
      t = setTimeout(() => {
        lastFocus.current = document.activeElement
        setEntered(false)
        setOpen(true)
        try {
          sessionStorage.setItem('atelier-brief-seen', '1')
        } catch {
          /* private mode — ignore */
        }
      }, 900)
    }

    return () => {
      window.removeEventListener(OPEN_BRIEF_EVENT, onOpen)
      clearTimeout(t)
    }
  }, [])

  /* ---------- lock scroll, focus trap, esc ---------- */
  useEffect(() => {
    if (!open) return
    const lenis = window.__lenis
    if (lenis) lenis.stop()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab') return
      const nodes = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (!nodes || !nodes.length) return
      const list = Array.from(nodes).filter((n) => n.offsetParent !== null)
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    const t = setTimeout(() => {
      const focusTarget = dialogRef.current?.querySelector('[data-autofocus]')
      focusTarget?.focus()
    }, 380)

    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(t)
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
      if (lenis) lenis.start()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const close = () => {
    setOpen(false)
    setEntered(true)
    lastFocus.current?.focus?.()
  }

  /* ---------- form ---------- */
  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((p) => ({ ...p, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) next.phone = 'Enter a reachable phone number.'
    if (!form.city) next.city = 'Choose a city.'
    if (!form.type) next.type = 'Select a property type.'
    if (form.requirements.trim().length < 10) next.requirements = 'A sentence or two about the space helps.'
    return next
  }

  const submit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) {
      document.getElementById(`brief-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setSent(true)
  }

  const reset = () => {
    setSent(false)
    setForm(emptyForm)
  }

  const body = createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[85] flex items-end justify-center bg-charcoal/70 backdrop-blur-[6px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={close}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: '4%', opacity: 0, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: '3%', opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[94svh] w-full max-w-2xl flex-col overflow-hidden bg-ivory shadow-[0_40px_120px_-40px_rgba(0,0,0,0.7)] sm:max-h-[90vh] sm:rounded-sm"
          >
            {/* close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close consultation form"
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 bg-ivory/85 text-charcoal backdrop-blur transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
            >
              <X size={16} />
            </button>

            <div className="overflow-y-auto overscroll-contain px-6 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-11">
              {!entered ? (
                /* ---------- welcome panel ---------- */
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <p className="flex items-center gap-3 text-[10.5px] uppercase tracking-caps text-bronze">
                    <span className="inline-block h-px w-7 bg-bronze/50" />
                    Free consultation · 30 minutes
                  </p>
                  <h2
                    id="brief-title"
                    className="mt-4 font-serif text-[clamp(1.7rem,4.4vw,2.6rem)] font-light leading-[1.03] tracking-[-0.03em] text-charcoal"
                  >
                    Let's design something
                    <br />
                    <span className="italic text-bronze">extraordinary.</span>
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-[14.5px] leading-relaxed text-graphite/75">
                    Fill in your consultation brief and a senior designer replies within one working day —
                    with questions, not a sales pitch.
                  </p>

                  <ul className="mt-6 grid gap-2 text-[13px] text-graphite/80">
                    {['A 30-minute call about your space', 'Met by a lead designer, not a call centre', 'A fixed, itemised quote before any work'].map(
                      (item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check size={14} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>

                  <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                    <button type="button" onClick={() => setEntered(true)} className="btn btn-dark w-full sm:w-auto">
                      Fill the brief
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <button type="button" onClick={close} className="btn btn-outline w-full sm:w-auto">
                      Browse the site first
                    </button>
                  </div>

                  <p className="mt-5 text-[11px] text-stone">
                    Prefer to talk? <a href="tel:+918047182200" className="link-underline text-charcoal">+91 080 4718 2200</a>
                  </p>
                </motion.div>
              ) : sent ? (
                /* ---------- success ---------- */
                <div role="status" className="py-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-bronze/15 text-bronze-deep">
                    <Check size={22} />
                  </span>
                  <h2 id="brief-title" className="mt-6 font-serif text-[27px] font-light leading-tight text-charcoal">
                    Thank you, {form.name.split(' ')[0] || 'friend'}.
                  </h2>
                  <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-graphite/75">
                    Your brief is with the studio. A designer will write to you within one working day at{' '}
                    <span className="text-charcoal">{form.email}</span>.
                  </p>
                  <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
                    <button type="button" onClick={close} className="btn btn-dark w-full sm:w-auto">
                      Back to the site
                    </button>
                    <button type="button" onClick={reset} className="btn btn-outline w-full sm:w-auto">
                      Send another brief
                    </button>
                  </div>
                </div>
              ) : (
                /* ---------- form ---------- */
                <form onSubmit={submit} noValidate>
                  <div className="flex items-center justify-between gap-4 pr-10">
                    <p className="text-[10.5px] uppercase tracking-caps text-stone">Consultation brief</p>
                    <p className="shrink-0 text-[10.5px] uppercase tracking-caps text-bronze">Free · 30 min</p>
                  </div>
                  <h2 id="brief-title" className="mt-3 font-serif text-[clamp(1.4rem,3.4vw,1.9rem)] font-light leading-tight tracking-[-0.02em] text-charcoal">
                    Tell us about your space
                  </h2>

                  <div className="mt-6 grid gap-x-7 gap-y-5 sm:grid-cols-2">
                    <BriefField label="Full name" error={errors.name} htmlFor="brief-name">
                      <input
                        id="brief-name"
                        className="field"
                        type="text"
                        autoComplete="name"
                        placeholder="Ananya Mehra"
                        value={form.name}
                        onChange={set('name')}
                        data-autofocus
                        aria-invalid={!!errors.name}
                      />
                    </BriefField>

                    <BriefField label="Email" error={errors.email} htmlFor="brief-email">
                      <input
                        id="brief-email"
                        className="field"
                        type="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={set('email')}
                        aria-invalid={!!errors.email}
                      />
                    </BriefField>

                    <BriefField label="Phone" error={errors.phone} htmlFor="brief-phone">
                      <input
                        id="brief-phone"
                        className="field"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={set('phone')}
                        aria-invalid={!!errors.phone}
                      />
                    </BriefField>

                    <BriefField label="City" error={errors.city} htmlFor="brief-city">
                      <select id="brief-city" className="field" value={form.city} onChange={set('city')} aria-invalid={!!errors.city}>
                        <option value="">Select your city</option>
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </BriefField>
                  </div>

                  <div className="mt-5">
                    <p className="text-[10.5px] uppercase tracking-caps text-stone">Property type</p>
                    <div id="brief-type" tabIndex={-1} className="mt-2.5 flex flex-wrap gap-2">
                      {propertyTypes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setForm((f) => ({ ...f, type: t }))
                            setErrors((p) => ({ ...p, type: undefined }))
                          }}
                          aria-pressed={form.type === t}
                          className={`chip ${form.type === t ? 'chip-active' : 'bg-transparent'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.type && <BriefError>{errors.type}</BriefError>}
                  </div>

                  <div className="mt-5">
                    <p className="text-[10.5px] uppercase tracking-caps text-stone">
                      Budget range <span className="normal-case tracking-normal text-stone/70">(optional)</span>
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? '' : b }))}
                          aria-pressed={form.budget === b}
                          className={`chip ${form.budget === b ? 'chip-active' : 'bg-transparent'}`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <BriefField label="Project requirements" error={errors.requirements} htmlFor="brief-requirements">
                      <textarea
                        id="brief-requirements"
                        className="field resize-none"
                        rows={3}
                        placeholder="Three bedrooms, a kitchen we actually cook in, and storage that disappears…"
                        value={form.requirements}
                        onChange={set('requirements')}
                        aria-invalid={!!errors.requirements}
                      />
                    </BriefField>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/10 pt-5">
                    <p className="max-w-[26ch] text-[10.5px] leading-relaxed text-stone">
                      No spam. We only contact you about your project.
                    </p>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={close} className="btn btn-outline px-4">
                        <ArrowLeft size={14} aria-hidden="true" />
                        Site
                      </button>
                      <button type="submit" className="btn btn-dark">
                        Send the brief
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )

  return body
}

function BriefField({ label, error, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-[10.5px] uppercase tracking-caps text-stone">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error && <BriefError>{error}</BriefError>}
    </div>
  )
}

function BriefError({ children }) {
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[#B4553F]" role="alert">
      <span aria-hidden="true">!</span>
      {children}
    </p>
  )
}
