import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { testimonials } from '../data/content'
import { FadeIn } from './Reveal'

/**
 * Avis clients : une citation à la fois, qui change toutes les 7 s.
 * Le défilement automatique s'arrête au survol, au focus, et dès que
 * l'utilisateur choisit lui-même un avis.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) {
      return
    }
    const id = window.setInterval(() => setIndex((value) => (value + 1) % testimonials.length), 7000)
    return () => window.clearInterval(id)
  }, [paused])

  const current = testimonials[index]

  return (
    <section
      id="avis"
      className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase">
            <span className="text-clay-deep">05</span> — Ils en parlent
          </p>
        </FadeIn>

        <div className="lg:col-span-9">
          <svg viewBox="0 0 48 36" className="mb-8 h-9 w-12 text-clay" aria-hidden>
            <path
              fill="currentColor"
              d="M0 36V21C0 9 6 2 18 0l2 5c-7 2-10 6-10 12h8v19H0Zm28 0V21c0-12 6-19 18-21l2 5c-7 2-10 6-10 12h8v19H28Z"
            />
          </svg>

          <div className="relative min-h-[17rem] sm:min-h-[14rem] md:min-h-[16rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <blockquote className="font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.2] font-light tracking-[-0.015em] text-balance">
                  « {current.quote} »
                </blockquote>
                <figcaption className="mt-8 text-sm">
                  <span className="font-semibold">{current.name}</span>
                  <span className="text-ink-soft"> — {current.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-12 flex items-center gap-3" role="group" aria-label="Choisir un avis">
            {testimonials.map((item, dot) => (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  setIndex(dot)
                  setPaused(true)
                }}
                aria-label={`Avis de ${item.name}`}
                aria-current={dot === index}
                className="group py-3"
              >
                <span
                  className={`block h-0.5 rounded-full transition-all duration-500 ${
                    dot === index ? 'w-14 bg-ink' : 'w-6 bg-ink/25 group-hover:bg-ink/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
