import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { stats } from '../data/content'
import { FadeIn } from './Reveal'

/** Compteur qui monte jusqu'à sa valeur quand il entre dans l'écran. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) {
      return
    }
    const controls = animate(0, value, {
      duration: reduce ? 0 : 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <span ref={ref}>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span aria-hidden>
        {display}
        {suffix}
      </span>
    </span>
  )
}

/** Chiffres clés, sur fond encre pour casser le rythme de la page. */
export function Stats() {
  return (
    <section aria-label="Le studio en chiffres" className="bg-ink py-24 text-paper md:py-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <FadeIn>
          <p className="mb-14 text-xs font-semibold tracking-[0.25em] uppercase md:mb-20">
            <span className="text-clay">04</span> — En chiffres
          </p>
        </FadeIn>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.08} className="border-t border-paper/20 pt-6">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-none font-light tracking-[-0.04em]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="mt-4 max-w-[14rem] text-sm leading-relaxed text-paper/65" aria-hidden>
                {stat.label}
              </dd>
            </FadeIn>
          ))}
        </dl>
      </div>
    </section>
  )
}
