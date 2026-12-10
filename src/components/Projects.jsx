import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, MapPin, Ruler, Palette } from 'lucide-react'
import { Eyebrow } from './Text'
import { projects, img } from '../data/site'
import Photo from './Photo'
import { scrollToId } from '../lib/scrollTo'
import { openBrief } from './ConsultationModal'

const ease = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <section id="projects" className="relative bg-ivory py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div data-reveal>
              <Eyebrow>Featured Projects</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.5rem)] font-light leading-[1.02] tracking-[-0.03em]"
            >
              Selected work, <span className="italic text-bronze">quiet details.</span>
            </h2>
          </div>
          <p data-reveal data-delay="0.16" className="max-w-[36ch] text-[14.5px] leading-relaxed text-graphite/75 lg:col-span-4 lg:col-start-9">
            Four homes that describe how we work: one idea, held consistently from the door to the last drawer.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24">
          {projects.map((p, i) => (
            <ProjectBlock key={p.name} project={p} index={i} onOpen={() => setOpen(i)} />
          ))}
        </div>
      </div>

      {/* Project detail overlay */}
      <AnimatePresence>
        {open !== null && <ProjectPanel project={projects[open]} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}

function ProjectBlock({ project, index, onOpen }) {
  // two alternating editorial arrangements
  const layouts = [
    'lg:col-span-7 lg:col-start-1',
    'lg:col-span-4 lg:col-start-9 lg:pt-24',
    'lg:col-span-5 lg:col-start-2',
    'lg:col-span-6 lg:col-start-7 lg:pt-16',
  ]
  const layout = layouts[index % layouts.length]
  const tall = index % 2 === 0

  return (
    <article className={`group ${layout}`} data-reveal>
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left"
        aria-label={`View project ${project.name}`}
      >
        <div
          data-clip
          className={`relative overflow-hidden bg-sand ${tall ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[4/5]'}`}
        >
          <Photo
            id={tall ? project.image : project.wide}
            width={1200}
            widths={[640, 960, 1440, 1920]}
            sizes="(max-width: 1024px) 92vw, 55vw"
            alt={`${project.name} — ${project.style} interior in ${project.location}`}
            className="h-full w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.05]"
          />
          <span className="pointer-events-none absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/15" />
          <span className="pointer-events-none absolute bottom-4 right-4 flex translate-y-3 items-center gap-2 rounded-full bg-ivory/95 px-4 py-2 text-[11.5px] font-medium uppercase tracking-caps text-charcoal opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
            View Project
            <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6 border-t border-charcoal/10 pt-4">
          <div>
            <h3 className="font-serif text-[clamp(1.25rem,2.2vw,1.75rem)] font-light leading-tight tracking-[-0.02em]">
              {project.name}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-[12px] text-stone">
              <MapPin size={12} aria-hidden="true" />
              {project.location}
            </p>
          </div>
          <dl className="hidden shrink-0 text-right text-[11px] uppercase tracking-caps text-stone sm:block">
            <dt className="sr-only">Property type and style</dt>
            <dd>{project.type}</dd>
            <dd className="mt-1 text-bronze">{project.style}</dd>
          </dl>
        </div>
      </button>
    </article>
  )
}

function ProjectPanel({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex justify-end bg-charcoal/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <motion.article
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.65, ease }}
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-ivory"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-charcoal shadow transition hover:bg-charcoal hover:text-ivory"
          aria-label="Close project"
        >
          <X size={17} />
        </button>

        <Photo
          id={project.wide}
          width={1400}
          alt={`${project.name} interior`}
          className="h-[46vh] w-full object-cover"
        />

        <div className="px-6 pb-14 pt-8 sm:px-10">
          <p className="text-[10.5px] uppercase tracking-caps text-bronze">{project.year} · {project.type}</p>
          <h2 className="mt-3 font-serif text-[clamp(1.8rem,4vw,2.6rem)] font-light leading-[1.05] tracking-[-0.03em]">
            {project.name}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-graphite/80">{project.blurb}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-charcoal/10 py-6 text-[13px]">
            <div>
              <dt className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-caps text-stone">
                <MapPin size={12} aria-hidden="true" /> Location
              </dt>
              <dd className="mt-1.5 text-charcoal">{project.location}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-caps text-stone">
                <Ruler size={12} aria-hidden="true" /> Property
              </dt>
              <dd className="mt-1.5 text-charcoal">{project.type}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-caps text-stone">
                <Palette size={12} aria-hidden="true" /> Style
              </dt>
              <dd className="mt-1.5 text-charcoal">{project.style}</dd>
            </div>
            <div>
              <dt className="text-[10.5px] uppercase tracking-caps text-stone">Scope</dt>
              <dd className="mt-1.5 text-charcoal">Design + Turnkey execution</dd>
            </div>
          </dl>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Photo
              id={project.wide}
              width={800}
              widths={[420, 640, 900]}
              sizes="40vw"
              alt={`${project.name} detail view`}
              className="aspect-[4/5] w-full object-cover"
            />
            <Photo
              id={project.image}
              width={800}
              widths={[420, 640, 900]}
              sizes="40vw"
              alt={`${project.name} material detail`}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose()
                setTimeout(openBrief, 260)
              }}
              className="btn btn-dark"
            >
              Start a project like this
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <button type="button" onClick={onClose} className="btn btn-outline">
              Back to projects
            </button>
          </div>
        </div>
      </motion.article>
    </motion.div>
  )
}
