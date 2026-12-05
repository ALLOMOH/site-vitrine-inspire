import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Artwork } from './Artwork'
import { RevealLines } from './Reveal'

/**
 * Hero : un très grand titre en serif révélé ligne par ligne, et un visuel
 * qui s'éloigne en parallaxe quand on commence à descendre.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: titleY }} className="relative z-10 lg:col-span-8">
          <motion.p
            className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.25em] uppercase md:mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="inline-block size-2 rounded-full bg-clay" />
            Studio de design d'espaces · Abidjan &amp; Lyon
          </motion.p>

          <RevealLines
            as="h1"
            immediate
            delay={0.15}
            className="font-display text-[clamp(3.2rem,10.5vw,10.5rem)] leading-[0.92] font-light tracking-[-0.035em]"
            lines={[
              'Des lieux',
              <>
                qui <em className="font-normal text-clay italic">racontent</em>
              </>,
              'qui vous êtes.',
            ]}
          />

          <motion.div
            className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between md:mt-14 lg:max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-md text-lg leading-relaxed text-ink-soft">
              Hôtels, boutiques, cafés et maisons : nous dessinons l'espace, l'identité et le mobilier, de la première esquisse
              au dernier coup de pinceau.
            </p>
            <a
              href="#projets"
              className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold"
            >
              <span className="flex size-12 items-center justify-center rounded-full border border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M12 4v16m0 0-6-6m6 6 6-6" />
                </svg>
              </span>
              Voir les projets
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative lg:col-span-4 lg:self-end"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="aspect-[4/5] overflow-hidden rounded-t-[999px] max-lg:mx-auto max-lg:max-w-sm">
            <motion.div style={{ y: artY, scale: artScale }} className="size-full">
              <Artwork palette="clay" variant={0} className="size-full" title="Composition d'arches en terre cuite" />
            </motion.div>
          </div>
          <p className="mt-4 flex justify-between text-xs tracking-wide text-ink-soft max-lg:mx-auto max-lg:max-w-sm">
            <span>Hôtel Lagune</span>
            <span>Grand-Bassam, 2026</span>
          </p>
        </motion.div>
      </div>

      <div className="mx-auto mt-16 flex max-w-[1600px] items-center justify-between border-t border-ink/15 px-5 py-5 text-xs tracking-wide text-ink-soft md:mt-24 md:px-10">
        <span>Depuis 2014</span>
        <span className="hidden sm:inline">Architecture · Identité · Mobilier</span>
        <span className="flex items-center gap-2">
          Défiler
          <motion.span
            className="inline-block"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          >
            ↓
          </motion.span>
        </span>
      </div>
    </section>
  )
}
