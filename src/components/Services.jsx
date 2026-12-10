import { Eyebrow } from './Text'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/site'
import Photo from './Photo'
import { scrollToId } from '../lib/scrollTo'

export default function Services() {
  return (
    <section id="services" className="relative bg-ivory py-24 sm:py-32">
      <div className="shell">
        {/* Header — asymmetric */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow data-reveal>Our Services</Eyebrow>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.6rem)] font-light leading-[1.02] tracking-[-0.03em]"
            >
              Everything a home needs,
              <br />
              <span className="italic text-bronze">from one studio.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <p data-reveal data-delay="0.16" className="max-w-[38ch] text-[15px] leading-relaxed text-graphite/75">
              Design, engineering and execution held in the same hands. Pick a room or hand us the keys —
              the standard does not change.
            </p>
            <div data-reveal="line" data-delay="0.25" className="mt-7 h-px w-full bg-charcoal/15" />
            <p className="mt-4 text-[11px] uppercase tracking-caps text-stone">08 disciplines · 12 cities</p>
          </div>
        </div>

        {/* Service rows */}
        <div className="mt-16 border-t border-charcoal/10">
          {services.map((s, i) => (
            <ServiceRow key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceRow({ service, index }) {
  return (
    <a
      href="#contact"
      onClick={(e) => {
        e.preventDefault()
        scrollToId('#contact')
      }}
      data-reveal
      data-delay={String(Math.min(index * 0.04, 0.2))}
      className="group relative grid grid-cols-[2.6rem_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-charcoal/10 py-7 transition-colors duration-500 sm:grid-cols-[4rem_1.1fr_1fr_auto] sm:gap-x-8 sm:py-9 lg:hover:bg-beige/50"
    >
      {/* hover fill */}
      <span className="pointer-events-none absolute inset-y-0 -left-6 -right-6 -z-0 origin-left scale-x-0 bg-beige/60 transition-transform duration-700 ease-editorial group-hover:scale-x-100" />

      <span className="relative font-sans text-[11px] uppercase tracking-caps text-stone transition-colors duration-500 group-hover:text-bronze">
        {service.n}
      </span>

      <h3 className="relative font-serif text-[clamp(1.35rem,2.6vw,2.05rem)] font-light leading-tight tracking-[-0.02em] transition-transform duration-700 ease-editorial lg:group-hover:translate-x-2">
        {service.title}
      </h3>

      <p className="relative col-start-2 max-w-[46ch] text-[13.5px] leading-relaxed text-graphite/70 sm:col-start-3">
        {service.desc}
      </p>

      <div className="relative col-start-3 row-start-1 flex items-center gap-4 sm:col-start-4">
        <span className="hidden whitespace-nowrap rounded-full border border-charcoal/15 px-3 py-1 text-[10.5px] uppercase tracking-caps text-graphite/70 transition-colors duration-500 group-hover:border-bronze/40 group-hover:text-bronze-deep md:block">
          {service.note}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-charcoal/15 text-charcoal transition-all duration-500 ease-editorial group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </div>

      {/* Peek image — follows the row on hover (desktop only) */}
      <div
        className="pointer-events-none absolute right-[16%] top-1/2 z-20 hidden h-[190px] w-[280px] -translate-y-1/2 scale-95 overflow-hidden rounded-sm opacity-0 shadow-[0_30px_60px_-25px_rgba(27,25,23,0.55)] transition-all duration-500 ease-editorial group-hover:scale-100 group-hover:opacity-100 lg:block"
        aria-hidden="true"
      >
        <Photo
          id={service.image}
          width={640}
          widths={[400, 640, 900]}
          sizes="280px"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
    </a>
  )
}
