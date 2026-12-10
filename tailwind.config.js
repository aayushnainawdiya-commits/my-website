/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F7F3EC',
        beige: '#EFE7DA',
        sand: '#E4D8C6',
        charcoal: '#1B1917',
        graphite: '#3A3631',
        stone: '#7A7167',
        bronze: '#A9835C',
        'bronze-deep': '#8A6844',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        caps: '0.22em',
      },
      maxWidth: {
        shell: '84rem',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'scroll-dot': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '25%': { opacity: '1' },
          '75%': { opacity: '1' },
          '100%': { transform: 'translateY(22px)', opacity: '0' },
        },
        'ken-burns': {
          '0%': { transform: 'scale(1.14) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1) translate3d(0,0,0)' },
        },
        drift: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'scroll-dot': 'scroll-dot 2.2s cubic-bezier(0.22,1,0.36,1) infinite',
        'ken-burns': 'ken-burns 2.4s cubic-bezier(0.22,1,0.36,1) forwards',
        drift: 'drift 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
