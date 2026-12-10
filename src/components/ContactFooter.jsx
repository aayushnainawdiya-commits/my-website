import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Mail, Phone, MapPin } from 'lucide-react'
import { InstagramMark, LinkedinMark, XMark } from './BrandIcons'
import { Eyebrow } from './Text'
import { cities } from '../data/site'
import { scrollToId } from '../lib/scrollTo'

const propertyTypes = ['1 BHK', '2 BHK', '3 BHK', '4 BHK+', 'Villa', 'Office']
const budgets = ['Under ₹5L', '₹5–10L', '₹10–20L', '₹20–40L', '₹40L+']

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    type: '',
    requirements: '',
    budget: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) next.phone = 'Enter a reachable phone number.'
    if (!form.city) next.city = 'Choose a city.'
    if (!form.type) next.type = 'Select a property type.'
    if (form.requirements.trim().length < 10)
      next.requirements = 'A sentence or two about the space helps.'
    return next
  }

  const submit = (e) => {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length) {
      const first = document.getElementById(`field-${Object.keys(next)[0]}`)
      first?.focus()
      return
    }
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-charcoal py-24 text-ivory sm:py-32">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div data-reveal>
              <Eyebrow light>Let's Begin</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(2.1rem,5vw,3.8rem)] font-light leading-[0.98] tracking-[-0.035em] text-ivory"
            >
              Let's design something
              <br />
              <span className="italic text-bronze">extraordinary.</span>
            </h2>
            <p data-reveal data-delay="0.16" className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-white/60">
              Tell us about the space. A senior designer replies within one working day — with questions,
              not a sales pitch.
            </p>

            <div className="mt-10 space-y-5" data-reveal data-delay="0.22">
              <ContactLine icon={<Phone size={14} />} label="Studio line" value="+91 080 4718 2200" href="tel:+918047182200" />
              <ContactLine icon={<Mail size={14} />} label="Write to us" value="studio@atelierliving.in" href="mailto:studio@atelierliving.in" />
              <ContactLine
                icon={<MapPin size={14} />}
                label="Studio"
                value="4th Floor, Hatworks, 12th Main, Indiranagar, Bengaluru 560038"
              />
            </div>

            <div className="mt-10 flex flex-wrap gap-2" data-reveal data-delay="0.28">
              {[
                { Icon: InstagramMark, label: 'Instagram' },
                { Icon: LinkedinMark, label: 'LinkedIn' },
                { Icon: XMark, label: 'X' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-bronze hover:bg-bronze hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: form */}
          <div className="lg:col-span-7">
            <div data-reveal className="relative rounded-sm border border-white/12 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-9">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                  role="status"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-bronze/20 text-bronze">
                    <Check size={22} />
                  </span>
                  <h3 className="mt-6 font-serif text-[28px] font-light leading-tight text-ivory">
                    Thank you, {form.name.split(' ')[0]}.
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-white/60">
                    Your brief is with our studio team. You will hear from a designer within one working
                    day at <span className="text-ivory">{form.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', phone: '', city: '', type: '', requirements: '', budget: '' })
                    }}
                    className="btn btn-ghost-light mt-8"
                  >
                    Send another brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="flex items-center justify-between">
                    <p className="text-[10.5px] uppercase tracking-caps text-white/50">Consultation brief</p>
                    <p className="text-[10.5px] uppercase tracking-caps text-bronze">Free · 30 min</p>
                  </div>

                  <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name} htmlFor="field-name">
                      <input
                        id="field-name"
                        className="field-light"
                        type="text"
                        autoComplete="name"
                        placeholder="Ananya Mehra"
                        value={form.name}
                        onChange={set('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                      />
                    </Field>

                    <Field label="Email" error={errors.email} htmlFor="field-email">
                      <input
                        id="field-email"
                        className="field-light"
                        type="email"
                        autoComplete="email"
                        placeholder="you@email.com"
                        value={form.email}
                        onChange={set('email')}
                        aria-invalid={!!errors.email}
                      />
                    </Field>

                    <Field label="Phone" error={errors.phone} htmlFor="field-phone">
                      <input
                        id="field-phone"
                        className="field-light"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={set('phone')}
                        aria-invalid={!!errors.phone}
                      />
                    </Field>

                    <Field label="City" error={errors.city} htmlFor="field-city">
                      <select
                        id="field-city"
                        className="field-light"
                        value={form.city}
                        onChange={set('city')}
                        aria-invalid={!!errors.city}
                      >
                        <option value="">Select your city</option>
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <div className="mt-7">
                    <p className="text-[10.5px] uppercase tracking-caps text-white/50">Property type</p>
                    <div id="field-type" tabIndex={-1} className="mt-3 flex flex-wrap gap-2">
                      {propertyTypes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, type: t }))}
                          aria-pressed={form.type === t}
                          className={`rounded-full border px-4 py-2 text-[12.5px] transition-all duration-300 ${
                            form.type === t
                              ? 'border-bronze bg-bronze text-white'
                              : 'border-white/18 text-white/70 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.type && <ErrorText>{errors.type}</ErrorText>}
                  </div>

                  <div className="mt-7">
                    <p className="text-[10.5px] uppercase tracking-caps text-white/50">
                      Budget range <span className="normal-case tracking-normal text-white/30">(optional)</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? '' : b }))}
                          aria-pressed={form.budget === b}
                          className={`rounded-full border px-4 py-2 text-[12.5px] transition-all duration-300 ${
                            form.budget === b
                              ? 'border-bronze bg-bronze text-white'
                              : 'border-white/18 text-white/70 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7">
                    <Field label="Project requirements" error={errors.requirements} htmlFor="field-requirements">
                      <textarea
                        id="field-requirements"
                        className="field-light resize-none"
                        rows={4}
                        placeholder="Three bedrooms, a kitchen we actually cook in, and storage that disappears…"
                        value={form.requirements}
                        onChange={set('requirements')}
                        aria-invalid={!!errors.requirements}
                      />
                    </Field>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <p className="max-w-[30ch] text-[11px] leading-relaxed text-white/35">
                      By submitting you agree to be contacted about your project. No spam, ever.
                    </p>
                    <button type="submit" className="btn btn-bronze">
                      Request my consultation
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .field-light {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(255,255,255,0.18);
          background: transparent;
          padding: 0.65rem 0;
          font-size: 14.5px;
          color: #F7F3EC;
          transition: border-color .3s ease;
          border-radius: 0;
        }
        .field-light::placeholder { color: rgba(247,243,236,0.32); }
        .field-light:focus { outline: none; border-color: #A9835C; }
        .field-light option { background: #1B1917; color: #F7F3EC; }
      `}</style>
    </section>
  )
}

function Field({ label, error, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-[10.5px] uppercase tracking-caps text-white/50">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && <ErrorText>{error}</ErrorText>}
    </div>
  )
}

function ErrorText({ children }) {
  return (
    <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-[#E7A9A0]" role="alert">
      <span aria-hidden="true">!</span>
      {children}
    </p>
  )
}

function ContactLine({ icon, label, value, href }) {
  const content = (
    <span className="flex items-start gap-3">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-bronze">
        {icon}
      </span>
      <span>
        <span className="block text-[10px] uppercase tracking-caps text-white/40">{label}</span>
        <span className="mt-0.5 block max-w-[32ch] text-[13.5px] leading-relaxed text-white/80">{value}</span>
      </span>
    </span>
  )
  if (!href) return content
  return (
    <a href={href} className="block transition-opacity hover:opacity-70">
      {content}
    </a>
  )
}

/* ------------------------------------------------------------------ */

export function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done

  const subscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState('error')
      return
    }
    setState('done')
    setEmail('')
  }

  return (
    <footer className="relative overflow-hidden bg-ivory pt-20">
      <div className="shell">
        <div className="grid gap-12 border-b border-charcoal/10 pb-14 md:grid-cols-12">
          {/* brand */}
          <div className="md:col-span-4">
            <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('#top') }} className="flex items-baseline gap-2.5">
              <span className="font-serif text-[24px] leading-none tracking-[-0.02em] text-charcoal">Atelier</span>
              <span className="text-[10px] uppercase tracking-caps text-bronze">Living</span>
            </a>
            <p className="mt-4 max-w-[30ch] text-[13.5px] leading-relaxed text-graphite/70">
              An interior architecture studio designing calm, characterful homes across India since 2006.
            </p>
            <div className="mt-6 flex gap-2">
              {[
                { Icon: InstagramMark, label: 'Instagram' },
                { Icon: LinkedinMark, label: 'LinkedIn' },
                { Icon: XMark, label: 'X' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); scrollToId('#contact') }}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-charcoal/15 text-graphite transition-all duration-300 hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* nav */}
          <div className="md:col-span-2">
            <h3 className="text-[10.5px] uppercase tracking-caps text-stone">Studio</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-graphite/75">
              {[
                ['Home', '#top'],
                ['Our Services', '#services'],
                ['Design Gallery', '#gallery'],
                ['Projects', '#projects'],
                ['About Us', '#about'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={(e) => { e.preventDefault(); scrollToId(href) }} className="transition-colors hover:text-bronze">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[10.5px] uppercase tracking-caps text-stone">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-graphite/75">
              {['Full Home Interiors', 'Modular Kitchens', 'Wardrobe Design', 'Luxury Interiors', 'Home Renovation'].map(
                (s) => (
                  <li key={s}>
                    <a href="#services" onClick={(e) => { e.preventDefault(); scrollToId('#services') }} className="transition-colors hover:text-bronze">
                      {s}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* newsletter */}
          <div className="md:col-span-4">
            <h3 className="text-[10.5px] uppercase tracking-caps text-stone">The Journal</h3>
            <p className="mt-4 max-w-[32ch] text-[13.5px] leading-relaxed text-graphite/70">
              One considered letter a month — materials, rooms and the decisions behind them.
            </p>
            <form onSubmit={subscribe} noValidate className="mt-5">
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <div className="flex items-center gap-3 border-b border-charcoal/25 pb-2 focus-within:border-bronze">
                <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setState('idle')
                  }}
                  placeholder="Your email"
                  aria-invalid={state === 'error'}
                  aria-describedby="newsletter-status"
                  className="w-full bg-transparent py-1.5 text-[14px] text-charcoal placeholder:text-stone/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 text-[10.5px] uppercase tracking-caps text-charcoal transition-colors hover:text-bronze"
                >
                  Subscribe
                </button>
              </div>
              <p id="newsletter-status" role="status" className={`mt-2 h-4 text-[11.5px] ${state === 'error' ? 'text-[#B4553F]' : 'text-bronze-deep'}`}>
                {state === 'error' && 'Please enter a valid email.'}
                {state === 'done' && 'You are on the list. Thank you.'}
              </p>
            </form>
            <div className="mt-6">
              <h4 className="text-[10.5px] uppercase tracking-caps text-stone">Reach us</h4>
              <p className="mt-2 text-[13px] leading-relaxed text-graphite/70">
                +91 080 4718 2200
                <br />
                studio@atelierliving.in
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 py-6 text-[11.5px] text-stone sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Atelier Living Studio LLP. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            {['Privacy', 'Terms', 'Cookies'].map((l) => (
              <li key={l}>
                <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('#top') }} className="transition-colors hover:text-charcoal">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.22em] whitespace-nowrap text-center font-serif text-[clamp(4rem,17vw,15rem)] font-light leading-[0.8] tracking-[-0.05em] text-charcoal/[0.06]">
          Atelier Living
        </p>
      </div>
    </footer>
  )
}
