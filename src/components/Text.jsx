export function Eyebrow({ children, className = '', light = false }) {
  return (
    <p
      className={`flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-caps ${
        light ? 'text-white/70' : 'text-bronze'
      } ${className}`}
    >
      <span className={`inline-block h-px w-7 ${light ? 'bg-white/40' : 'bg-bronze/50'}`} />
      {children}
    </p>
  )
}

export function SectionHead({ eyebrow, title, lead, light = false, className = '', align = 'left' }) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : ''} ${className}`}>
      <div data-reveal className={align === 'center' ? 'flex justify-center' : ''}>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </div>
      <h2
        data-reveal
        data-delay="0.08"
        className={`mt-5 font-serif text-[clamp(1.9rem,4.4vw,3.4rem)] font-light leading-[1.04] tracking-[-0.03em] ${
          light ? 'text-ivory' : ''
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          data-reveal
          data-delay="0.16"
          className={`mt-5 text-[15px] leading-relaxed ${
            light ? 'text-white/65' : 'text-graphite/75'
          } ${align === 'center' ? 'mx-auto max-w-[52ch]' : 'max-w-[52ch]'}`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
