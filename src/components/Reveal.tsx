import { motion } from 'motion/react'
import type { ReactNode } from 'react'

const ease = [0.16, 1, 0.3, 1] as const

/**
 * Révèle un titre ligne par ligne : chaque ligne monte depuis un masque,
 * comme sur les sites éditoriaux. Avec « moins d'animations », MotionConfig
 * (dans App) remplace le mouvement par un simple fondu.
 */
export function RevealLines({
  lines,
  className,
  delay = 0,
  as = 'h2',
  immediate = false,
}: {
  lines: ReactNode[]
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'p'
  /** Animer dès l'affichage (hero) plutôt qu'à l'entrée dans l'écran. */
  immediate?: boolean
}) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, margin: '0px 0px -10% 0px' } })}
      transition={{ staggerChildren: 0.09, delayChildren: delay }}
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: '110%', opacity: 0 },
              visible: { y: '0%', opacity: 1 },
            }}
            transition={{ duration: 1.1, ease }}
          >
            {line}
          </motion.span>
          {/* Espace pour les lecteurs d'écran, qui liraient sinon « lieuxqui ». */}{' '}
        </span>
      ))}
    </Tag>
  )
}

/** Fondu + légère montée à l'entrée dans l'écran. */
export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  )
}
