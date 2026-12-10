import { useState } from 'react'
import { img, srcSet, imgFallback } from '../data/site'

/**
 * Every photograph on the site. If the responsive Unsplash URL fails
 * (rate limiting, flaky network) it retries a plain compressed JPEG, and if
 * that also fails it leaves a tonal block rather than a broken-image icon.
 */
export default function Photo({
  id,
  alt = '',
  width = 1200,
  widths = [640, 960, 1400, 1920],
  sizes = '100vw',
  className = '',
  eager = false,
  ...rest
}) {
  const [step, setStep] = useState(0) // 0 = responsive, 1 = plain jpeg, 2 = failed

  const handleError = () => setStep((s) => (s < 1 ? 1 : 2))

  if (step === 2) {
    return (
      <div
        className={`bg-gradient-to-br from-sand via-beige to-sand ${className}`}
        role="img"
        aria-label={alt}
        {...rest}
      />
    )
  }

  return (
    <img
      src={step === 0 ? img(id, width) : imgFallback(id, width)}
      srcSet={step === 0 ? srcSet(id, widths) : undefined}
      sizes={step === 0 ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={handleError}
      className={className}
      {...rest}
    />
  )
}
