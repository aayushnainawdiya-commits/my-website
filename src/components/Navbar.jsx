import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../data/site'
import { scrollToId } from '../lib/scrollTo'
import { openBrief } from './ConsultationModal'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href).filter((h) => h !== '#top')
    const els = ids.map((id) => document.querySelector(id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // Let the drawer close first, then scroll
    setTimeout(() => scrollToId(href), 120)
  }

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-editorial ${
          solid
            ? 'bg-ivory/95 py-3 shadow-[0_1px_0_rgba(27,25,23,0.08)] backdrop-blur-md'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => go(e, '#top')}
            className="group flex items-baseline gap-2.5"
            aria-label="KK Interior & Exterior — home"
          >
            <span
              className={`font-serif text-[22px] leading-none tracking-[-0.02em] transition-colors duration-500 ${
                solid ? 'text-charcoal' : 'text-white'
              }`}
            >
              KK
            </span>
            <span
              className={`font-sans text-[10px] uppercase tracking-caps transition-colors duration-500 ${
                solid ? 'text-bronze' : 'text-white/70'
              }`}
            >
              Interior &amp; Exterior
            </span>
            <span
              className={`h-1 w-1 rounded-full transition-colors duration-500 ${
                solid ? 'bg-bronze' : 'bg-white/70'
              }`}
            />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors duration-300 ${
                    solid
                      ? isActive
                        ? 'text-charcoal'
                        : 'text-graphite/70 hover:text-charcoal'
                      : isActive
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-500 ease-editorial ${
                      solid ? 'bg-bronze' : 'bg-white'
                    } ${isActive ? 'scale-x-100' : ''}`}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => { setOpen(false); openBrief() }}
              className={`group hidden items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-medium transition-all duration-500 ease-editorial sm:inline-flex ${
                solid
                  ? 'bg-charcoal text-ivory hover:bg-bronze'
                  : 'bg-white/95 text-charcoal hover:bg-bronze hover:text-white'
              }`}
            >
              Book a Consultation
              <ArrowUpRight
                size={14}
                className="transition-transform duration-500 ease-editorial group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 lg:hidden ${
                solid
                  ? 'border-charcoal/20 text-charcoal hover:bg-charcoal hover:text-ivory'
                  : 'border-white/40 text-white hover:bg-white hover:text-charcoal'
              }`}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 z-40 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-charcoal/40 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav
          aria-label="Mobile"
          className={`absolute inset-x-0 top-0 origin-top bg-ivory px-6 pb-8 pt-24 transition-all duration-500 ease-editorial ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  className="flex items-baseline justify-between py-4 font-serif text-[26px] leading-none text-charcoal transition-colors duration-300 hover:text-bronze"
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  {link.label}
                  <span className="font-sans text-[10px] uppercase tracking-caps text-stone">
                    0{i + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => { setOpen(false); openBrief() }}
            className="btn btn-dark mt-6 w-full"
          >
            Book a Consultation
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <p className="mt-5 text-center text-[12px] text-stone">
            Bengaluru · Mumbai · Delhi NCR
          </p>
        </nav>
      </div>
    </>
  )
}
