import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Info } from 'lucide-react'
import { Eyebrow } from './Text'
import { estimator } from '../data/site'
import { openBrief } from './ConsultationModal'

const inr = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n)

const short = (n) => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`
  return `₹${Math.round(n / 1000)}K`
}

export default function Estimator() {
  const [typeId, setTypeId] = useState('2bhk')
  const [area, setArea] = useState(estimator.types[1].sqftDefault)
  const [styleId, setStyleId] = useState('modern')
  const [budgetId, setBudgetId] = useState('balanced')

  const type = estimator.types.find((t) => t.id === typeId)
  const style = estimator.styles.find((s) => s.id === styleId)
  const budget = estimator.budgets.find((b) => b.id === budgetId)

  const pickType = (t) => {
    setTypeId(t.id)
    setArea(t.sqftDefault)
  }

  const { low, high, mid, perSqft } = useMemo(() => {
    const sqft = Math.max(200, Math.min(12000, Number(area) || 0))
    const base = type.base + Math.max(0, sqft - type.sqftDefault) * estimator.perSqft * 0.55
    const core = base * style.mult * budget.mult
    const spread = estimator.rangeSpread
    const lowV = Math.round((core * (1 - spread)) / 1000) * 1000
    const highV = Math.round((core * (1 + spread)) / 1000) * 1000
    return {
      low: lowV,
      high: highV,
      mid: Math.round((lowV + highV) / 2),
      perSqft: Math.round(((lowV + highV) / 2) / sqft),
    }
  }, [type, area, style, budget])

  return (
    <section id="estimator" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: intro */}
          <div className="lg:col-span-4">
            <div data-reveal>
              <Eyebrow>Cost Estimator</Eyebrow>
            </div>
            <h2
              data-reveal
              data-delay="0.08"
              className="mt-5 font-serif text-[clamp(1.9rem,4.2vw,3rem)] font-light leading-[1.04] tracking-[-0.03em]"
            >
              Know the number<br />
              <span className="italic text-bronze">before you commit.</span>
            </h2>
            <p data-reveal data-delay="0.16" className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed text-graphite/75">
              Move the controls to get a realistic range for your home. It takes ten seconds and no phone number.
            </p>

            <div data-reveal data-delay="0.22" className="mt-7 flex gap-3 rounded-sm border border-charcoal/10 bg-beige/60 p-4">
              <Info size={15} className="mt-0.5 shrink-0 text-bronze" aria-hidden="true" />
              <p className="text-[11.5px] leading-relaxed text-stone">
                Sample pricing assumptions for illustration only — based on a turnkey scope (design,
                modular joinery, civil, painting and basic lighting). A written estimate follows the site visit.
              </p>
            </div>
          </div>

          {/* Right: calculator */}
          <div className="lg:col-span-8">
            <div data-reveal className="rounded-sm border border-charcoal/12 bg-beige/40 p-6 sm:p-9">
              <fieldset className="border-0">
                <legend className="text-[10.5px] uppercase tracking-caps text-stone">1 · Property type</legend>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {estimator.types.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => pickType(t)}
                      aria-pressed={typeId === t.id}
                      className={`rounded-sm border px-4 py-3 text-[13px] transition-all duration-300 ease-editorial ${
                        typeId === t.id
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-charcoal/15 bg-ivory text-graphite hover:border-charcoal/40'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-8 border-0">
                <legend className="text-[10.5px] uppercase tracking-caps text-stone">
                  2 · Carpet area
                </legend>
                <div className="mt-3 flex items-end justify-between gap-6">
                  <span className="font-serif text-[28px] leading-none text-charcoal">
                    {Number(area).toLocaleString('en-IN')}
                    <span className="ml-1.5 font-sans text-[12px] uppercase tracking-caps text-stone">sq ft</span>
                  </span>
                  <span className="text-[11px] text-stone">{type.label} · typical {type.sqftDefault} sq ft</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="6000"
                  step="50"
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  aria-label="Carpet area in square feet"
                  className="mt-4 h-1 w-full cursor-pointer appearance-none rounded-full bg-charcoal/15 accent-bronze [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-bronze [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-bronze"
                />
              </fieldset>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <fieldset className="border-0">
                  <legend className="text-[10.5px] uppercase tracking-caps text-stone">3 · Design style</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {estimator.styles.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setStyleId(s.id)}
                        aria-pressed={styleId === s.id}
                        className={`chip ${styleId === s.id ? 'chip-active' : 'bg-ivory'}`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="border-0">
                  <legend className="text-[10.5px] uppercase tracking-caps text-stone">4 · Budget preference</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {estimator.budgets.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBudgetId(b.id)}
                        aria-pressed={budgetId === b.id}
                        className={`chip ${budgetId === b.id ? 'chip-active' : 'bg-ivory'}`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              {/* Result */}
              <div className="mt-9 border-t border-charcoal/15 pt-7">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-caps text-stone">Estimated project range</p>
                    <motion.p
                      key={`${low}-${high}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                      className="mt-2 font-serif text-[clamp(1.9rem,4.6vw,3rem)] font-light leading-none tracking-[-0.03em] text-charcoal"
                    >
                      {short(low)} <span className="text-charcoal/30">–</span>{' '}
                      <span className="text-bronze-deep">{short(high)}</span>
                    </motion.p>
                    <p className="mt-3 text-[11.5px] text-stone">
                      {inr(low)} to {inr(high)} · approx. {inr(perSqft)}/sq ft
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openBrief}
                    className="btn btn-dark"
                  >
                    Get the itemised quote
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </div>

                {/* range bar */}
                <div className="mt-6">
                  <div className="relative h-[6px] w-full rounded-full bg-charcoal/10">
                    <motion.div
                      initial={false}
                      animate={{ left: `${((low - 300000) / 9000000) * 100}%`, width: `${((high - low) / 9000000) * 100}%` }}
                      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute top-0 h-full min-w-[8px] rounded-full bg-gradient-to-r from-bronze/60 to-bronze"
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[10px] uppercase tracking-caps text-stone/70">
                    <span>₹3L</span>
                    <span>₹30L</span>
                    <span>₹90L+</span>
                  </div>
                </div>

                <p className="mt-6 text-[11.5px] leading-relaxed text-stone">
                  Selected: <span className="text-charcoal">{type.label}</span> ·{' '}
                  <span className="text-charcoal">{style.label}</span> ·{' '}
                  <span className="text-charcoal">{budget.label}</span> budget
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
