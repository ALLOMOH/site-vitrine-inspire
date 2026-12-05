import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { services } from '../data/content'
import { FadeIn, RevealLines } from './Reveal'

/**
 * Savoir-faire : une liste numérotée en accordéon. Une seule ligne ouverte à
 * la fois ; au survol, le numéro passe en couleur d'accent.
 */
export function Services() {
  const [active, setActive] = useState(0)

  return (
    <section id="services" className="bg-paper-dark/60 py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12">
          <FadeIn className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase">
              <span className="text-clay-deep">02</span> — Savoir-faire
            </p>
          </FadeIn>
          <RevealLines
            className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.98] font-light tracking-[-0.03em] lg:col-span-9"
            lines={['Quatre métiers,', 'un seul regard.']}
          />
        </div>

        <ul className="border-t border-ink/20">
          {services.map((service, index) => {
            const isOpen = active === index
            return (
              <li key={service.title} className="border-b border-ink/20">
                <button
                  type="button"
                  className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 text-left md:grid-cols-[6rem_1fr_auto] md:py-10"
                  aria-expanded={isOpen}
                  aria-controls={`service-${index}`}
                  onClick={() => setActive(isOpen ? -1 : index)}
                >
                  <span
                    className={`font-display text-lg transition-colors duration-300 group-hover:text-clay ${isOpen ? 'text-clay' : 'text-ink-soft'}`}
                  >
                    0{index + 1}
                  </span>
                  <span className="font-display text-[clamp(1.6rem,4vw,3.4rem)] leading-tight tracking-[-0.02em] transition-transform duration-500 ease-out-expo group-hover:translate-x-3">
                    {service.title}
                  </span>
                  <span
                    className={`flex size-11 items-center justify-center rounded-full border border-ink/30 transition-all duration-500 ${
                      isOpen ? 'rotate-45 border-ink bg-ink text-paper' : 'group-hover:border-ink'
                    }`}
                    aria-hidden
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`service-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 md:grid-cols-[6rem_1fr] md:pb-12">
                        <div className="md:col-start-2 md:flex md:items-start md:justify-between md:gap-16">
                          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">{service.text}</p>
                          <ul className="mt-6 flex flex-wrap gap-2 md:mt-0 md:justify-end">
                            {service.tags.map((tag) => (
                              <li key={tag} className="rounded-full border border-ink/25 px-4 py-1.5 text-sm">
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
