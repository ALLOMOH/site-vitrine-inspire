import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'
import { Artwork } from './Artwork'
import { FadeIn } from './Reveal'

const text =
  "Un lieu réussi ne se remarque pas tout de suite. On y entre, on s'y attarde, on y revient. Notre travail consiste à rendre cette évidence possible : écouter longtemps, dessiner juste, construire avec des artisans qui aiment la matière autant que nous."

/** Un mot dont l'opacité suit la progression du défilement. */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  )
}

/**
 * Présentation du studio : le texte « s'allume » mot à mot au fil du défilement.
 * Avec « moins d'animations », le texte est affiché d'emblée en entier.
 */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')

  return (
    <section id="studio" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
      <div className="grid gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase">
            <span className="text-clay-deep">01</span> — Le studio
          </p>
        </FadeIn>

        <div className="lg:col-span-9">
          <p
            ref={ref}
            className="font-display text-[clamp(1.75rem,4vw,3.6rem)] leading-[1.15] font-light tracking-[-0.02em] text-balance"
          >
            {reduce
              ? text
              : words.map((word, index) => (
                  <Word
                    key={index}
                    word={word}
                    progress={scrollYProgress}
                    range={[index / words.length, (index + 1) / words.length]}
                  />
                ))}
          </p>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-24">
            <FadeIn className="flex gap-6">
              <div className="aspect-square w-28 shrink-0 overflow-hidden rounded-full md:w-36">
                <Artwork palette="moss" variant={1} className="size-full" />
              </div>
              <div>
                <h3 className="font-display text-2xl">Écouter d'abord</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Chaque projet commence par des semaines d'entretiens, de visites et de relevés. Le dessin vient après.
                </p>
              </div>
            </FadeIn>
            <FadeIn className="flex gap-6" delay={0.15}>
              <div className="aspect-square w-28 shrink-0 overflow-hidden rounded-full md:w-36">
                <Artwork palette="sand" variant={2} className="size-full" />
              </div>
              <div>
                <h3 className="font-display text-2xl">Fabriquer près d'ici</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">
                  Bois, terre, laiton, tissage : nous travaillons avec des ateliers proches du chantier, pour durer.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}
