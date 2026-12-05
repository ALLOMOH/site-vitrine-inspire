import { MotionConfig, useReducedMotion } from 'motion/react'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Manifesto } from './components/Manifesto'
import { Marquee } from './components/Marquee'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  const reduce = useReducedMotion()
  useSmoothScroll(!reduce)

  return (
    // reducedMotion="user" : si le système demande moins d'animations, Motion
    // coupe les déplacements et ne garde que les fondus.
    <MotionConfig reducedMotion="user">
      <a
        href="#studio"
        className="fixed top-3 left-3 z-[70] -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-paper focus:translate-y-0"
      >
        Aller au contenu
      </a>
      <div className="grain" aria-hidden />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Projects />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
