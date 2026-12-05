import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type MouseEvent } from 'react'
import { RevealLines } from './Reveal'

/**
 * Appel à l'action. Le gros bouton rond est « magnétique » : il se laisse
 * attirer par le curseur (désactivé avec « moins d'animations »).
 */
export function Contact() {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduce || !ref.current) {
      return
    }
    const box = ref.current.getBoundingClientRect()
    x.set((event.clientX - (box.left + box.width / 2)) * 0.35)
    y.set((event.clientY - (box.top + box.height / 2)) * 0.35)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-clay-deep text-paper">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-14 px-5 py-24 md:px-10 md:py-36 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="mb-8 text-xs font-semibold tracking-[0.25em] uppercase">06 — Contact</p>
          <RevealLines
            className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] font-light tracking-[-0.04em]"
            lines={['Parlons de', <em key="e" className="italic">votre lieu.</em>]}
          />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-paper">
            Un local à réinventer, une maison à habiter, une marque à installer ? Racontez-nous. Réponse sous 48 heures.
          </p>
        </div>

        <motion.a
          ref={ref}
          href="mailto:bonjour@maisonkora.studio"
          onMouseMove={onMove}
          onMouseLeave={reset}
          style={{ x: springX, y: springY }}
          className="group relative flex size-52 shrink-0 items-center justify-center self-center rounded-full bg-ink text-center md:size-64 lg:self-auto"
          whileTap={{ scale: 0.95 }}
        >
          <span className="absolute inset-0 scale-0 rounded-full bg-paper transition-transform duration-700 ease-out-expo group-hover:scale-100" />
          <span className="relative font-display text-2xl leading-tight transition-colors duration-500 group-hover:text-ink md:text-3xl">
            Écrire au
            <br />
            studio →
          </span>
        </motion.a>
      </div>
    </section>
  )
}
