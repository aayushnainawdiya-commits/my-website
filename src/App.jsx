import { useState } from 'react'
import './index.css'
import SmoothScroll from './components/SmoothScroll'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Projects from './components/Projects'
import About, { FloatingBar } from './components/About'
import { HowItWorks, Testimonials } from './components/Sections'
import WhyUs from './components/WhyUs'
import Estimator from './components/Estimator'
import Contact, { Footer } from './components/ContactFooter'
import ConsultationModal from './components/ConsultationModal'
import { useGsapAnimations } from './hooks/useGsapAnimations'

export default function App() {
  const [ready, setReady] = useState(false)
  // Animations are registered once the curtain lifts so ScrollTrigger measures
  // the final layout.
  useGsapAnimations([ready])

  return (
    <SmoothScroll>
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[120] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>
      <Preloader ready={ready} onDone={() => setReady(true)} />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Projects />
        <About />
        <HowItWorks />
        <WhyUs />
        <Estimator />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingBar />
      <ConsultationModal />
    </SmoothScroll>
  )
}
