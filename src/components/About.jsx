import { useEffect, useState } from 'react'
import { ArrowUpRight, Phone, ArrowUp } from 'lucide-react'
import Photo from './Photo'
import { scrollToId } from '../lib/scrollTo'
import { openBrief } from './ConsultationModal'

/* ------------------------------------------------------------------ */
/* Studio / About                                                      */
/* ------------------------------------------------------------------ */

export default function About() {
  return (
    <section className="relative bg-ivory py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Images — stacked, offset, parallax */}
          <div className="relative lg:col-span-6" data-parallax-parent>
            <figure data-clip className="relative aspect-[5/6] w-[84%] overflow-hidden bg-sand">
              <div data-parallax="0.1" className="absolute inset-0 scale-110">
                <Photo
                  id="photo-1521782462922-9318be1cfd04"
                  width={1100}
                  widths={[640, 960, 1400]}
                  sizes="(max-width: 1024px) 76vw, 42vw"
                  alt="Material samples and drawings on the studio's worktable"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>

            <figure
              data-clip
              className="absolute -bottom-8 right-0 aspect-[4/5] w-[44%] overflow-hidden border-[7px] border-ivory bg-sand shadow-[0_30px_60px_-30px_rgba(27,25,23,0.45)]"
            >
              <div data-parallax="0.16" className="absolute inset-0 scale-110">
                <Photo
                  id="photo-1594026112284-02bb6f3352fe"
                  width={800}
                  widths={[420, 640, 900]}
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  alt="Detail of a lime-plaster wall meeting oak joinery"
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>

            <span className="absolute -left-3 top-6 hidden h-24 w-px bg-bronze/40 sm:block" />
          </div>

          {/* Copy */}
          <div id="about" className="scroll-mt-28 lg:col-span-6 lg:pl-6">
            <div data-reveal>
              <p className="flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-caps text-bronze">
                <span className="inline-block h-px w-7 bg-bronze/50" />
                About the Studio
              </p>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(1.9rem,4.2vw,3.1rem)] font-light leading-[1.04] tracking-[-0.03em]"
            >
              A studio of forty,
              <br />
              <span className="italic text-bronze">a habit of restraint.</span>
            </h2>

            <div className="mt-6 max-w-[46ch] space-y-4 text-[15px] leading-relaxed text-graphite/80">
              <p data-reveal data-delay="0.14">
                KK Interior & Exterior began in 2006 in a single room above a carpenter's workshop in Indiranagar.
                We still work with that workshop — and we still believe the best rooms are the ones
                nobody has to explain.
              </p>
              <p data-reveal data-delay="0.2">
                Our designers are trained architects first. That means we draw to scale, we understand how
                a beam lands, and we will tell you honestly when a photograph will not survive contact
                with a family of four.
              </p>
            </div>

            <blockquote data-reveal data-delay="0.26" className="mt-8 border-l-2 border-bronze/50 pl-5">
              <p className="font-serif text-[19px] font-light italic leading-snug text-charcoal">
                “A home should be quiet enough that its people are the loudest thing in it.”
              </p>
              <footer className="mt-3 text-[10.5px] uppercase tracking-caps text-stone">
                Devika Rao — Founding Principal
              </footer>
            </blockquote>

            <div data-reveal data-delay="0.32" className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId('#projects')
                }}
                className="btn btn-dark"
              >
                Look at the work
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="tel:+918047182200" className="btn btn-outline">
                <Phone size={14} aria-hidden="true" />
                Talk to the studio
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Floating action bar                                                 */
/* ------------------------------------------------------------------ */

export function FloatingBar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => scrollToId('#top')}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-40 hidden h-11 w-11 place-items-center rounded-full border border-charcoal/15 bg-ivory/90 text-charcoal shadow-[0_15px_35px_-15px_rgba(27,25,23,0.5)] backdrop-blur transition-all duration-500 ease-editorial hover:bg-charcoal hover:text-ivory sm:grid ${
          scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp size={16} aria-hidden="true" />
      </button>

      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-ivory/97 px-4 py-3 backdrop-blur-md transition-transform duration-500 ease-editorial sm:hidden ${
          scrolled ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="flex items-center gap-2">
          <a
            href="tel:+918047182200"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-charcoal/20 text-charcoal"
            aria-label="Call the studio"
          >
            <Phone size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={openBrief}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-charcoal py-3 text-[13px] font-medium text-ivory"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>
    </>
  )
}
