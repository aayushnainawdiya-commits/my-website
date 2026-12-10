# ATELIER LIVING — Premium Interior Design Website

React 19 + Vite + Tailwind CSS + Framer Motion + GSAP + Lucide + Lenis.

## Folder structure
```
atelier-source/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/site.js                 ← saara content yahan (naam, prices, photos)
    ├── lib/scrollTo.jsx             ← smooth scroll helper
    ├── hooks/useGsapAnimations.js   ← reveal / parallax / clip animations
    └── components/
        ├── Preloader.jsx            ← opening curtain
        ├── Cursor.jsx               ← custom desktop cursor
        ├── SmoothScroll.jsx         ← Lenis
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Services.jsx
        ├── Gallery.jsx
        ├── Projects.jsx
        ├── About.jsx                ← studio + FloatingBar
        ├── Sections.jsx             ← HowItWorks + Testimonials
        ├── WhyUs.jsx
        ├── Estimator.jsx
        ├── ContactFooter.jsx        ← Contact + Footer
        ├── ConsultationModal.jsx    ← popup consultation brief
        ├── Photo.jsx                ← image with fallback
        ├── Text.jsx                 ← Eyebrow / SectionHead
        └── BrandIcons.jsx
```

## Chalao
```bash
cd atelier-source
npm install
npm run dev      # http://127.0.0.1:5178
npm run build    # dist/
npm run preview  # http://127.0.0.1:5179
```

## Content badalna
Sab kuch `src/data/site.js` me hai — services, gallery photos, projects,
testimonials, city list, estimator pricing. Photos Unsplash IDs se aati hain
(`img(id)` / `srcSet(id)`), apni photo lagani ho to file ko `public/` me daalo
aur `<Photo id=...>` ki jagah seedha `<img src="/apni-photo.jpg" />` use karo.

## Consultation popup
`src/components/ConsultationModal.jsx` — page load par khud khulta hai (per
session), aur har CTA se khulta hai:
```js
import { openBrief } from './ConsultationModal'
<button onClick={openBrief}>Book a Consultation</button>
```
Form abhi front-end only hai (submit par success screen). Real email/CRM ke liye
`submit()` me apna API call ya Formspree endpoint lagana hoga.
