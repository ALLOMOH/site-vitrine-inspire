import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useState, type MouseEvent } from 'react'
import { projects } from '../data/content'
import { Artwork } from './Artwork'
import { FadeIn, RevealLines } from './Reveal'

/**
 * Réalisations. Sur grand écran : une liste typographique, et au survol
 * d'une ligne un aperçu du projet suit le curseur (effet signature des
 * portfolios primés). Sur mobile et tablette, le survol n'existe pas : on
 * affiche des cartes avec leur visuel.
 */
export function Projects() {
  const [hovered, setHovered] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 })

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - box.left)
    y.set(event.clientY - box.top)
  }

  return (
    <section id="projets" className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-40">
      <div className="mb-14 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <FadeIn>
            <p className="mb-6 text-xs font-semibold tracking-[0.25em] uppercase">
              <span className="text-clay-deep">03</span> — Projets choisis
            </p>
          </FadeIn>
          <RevealLines
            className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.98] font-light tracking-[-0.03em]"
            lines={['Des lieux habités,', <em key="e" className="italic">pas des vitrines.</em>]}
          />
        </div>
        <FadeIn>
          <p className="max-w-sm leading-relaxed text-ink-soft">
            Une sélection de chantiers livrés ces trois dernières années, de la petite boutique à l'hôtel de quarante chambres.
          </p>
        </FadeIn>
      </div>

      {/* Bureau : liste + aperçu qui suit le curseur */}
      <ul
        className="relative hidden border-t border-ink/20 lg:block"
        onMouseMove={onMove}
        onMouseLeave={() => setHovered(null)}
      >
        {projects.map((project, index) => (
          <li key={project.name}>
            <a
              href="#contact"
              className={`grid grid-cols-12 items-baseline border-b border-ink/20 py-8 transition-opacity duration-500 ${
                hovered !== null && hovered !== index ? 'opacity-30' : 'opacity-100'
              }`}
              onMouseEnter={() => setHovered(index)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
            >
              <span className="col-span-6 font-display text-6xl font-light tracking-[-0.03em] xl:text-7xl">{project.name}</span>
              <span className="col-span-3 text-sm text-ink-soft">{project.kind}</span>
              <span className="col-span-2 text-sm text-ink-soft">{project.place}</span>
              <span className="col-span-1 text-right text-sm">{project.year}</span>
            </a>
          </li>
        ))}

        <motion.div
          className="pointer-events-none absolute top-0 left-0 z-10 size-0"
          style={{ x: springX, y: springY }}
          aria-hidden
        >
          <AnimatePresence>
            {hovered !== null && (
              <motion.div
                key={hovered}
                className="absolute -top-40 -left-32 h-80 w-64 overflow-hidden rounded-sm shadow-2xl shadow-ink/30"
                initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <Artwork palette={projects[hovered].palette} variant={projects[hovered].variant} className="size-full" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </ul>

      {/* Mobile et tablette : cartes */}
      <ul className="grid gap-10 sm:grid-cols-2 lg:hidden">
        {projects.map((project, index) => (
          <li key={project.name}>
            <FadeIn delay={(index % 2) * 0.1}>
              <a href="#contact" className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-sm">
                  <Artwork
                    palette={project.palette}
                    variant={project.variant}
                    className="size-full transition-transform duration-700 ease-out-expo group-hover:scale-105"
                    title={`Visuel du projet ${project.name}`}
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl tracking-[-0.02em]">{project.name}</h3>
                  <span className="text-sm">{project.year}</span>
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  {project.kind} · {project.place}
                </p>
              </a>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  )
}
