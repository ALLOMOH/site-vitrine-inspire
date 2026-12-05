import { motion } from 'motion/react'
import { navLinks } from '../data/content'

// Calculée une fois au chargement du module, hors du rendu.
const year = new Date().getFullYear()

/** Pied de page avec un très grand logotype qui se dévoile à l'arrivée. */
export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.25em] text-paper/50 uppercase">Abidjan</h2>
            <p className="mt-4 leading-relaxed">
              Rue des Jardins, Cocody
              <br />
              Côte d'Ivoire
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.25em] text-paper/50 uppercase">Lyon</h2>
            <p className="mt-4 leading-relaxed">
              Quai des Tanneurs
              <br />
              France
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.25em] text-paper/50 uppercase">Écrire</h2>
            <a
              href="mailto:bonjour@maisonkora.studio"
              className="mt-4 inline-block border-b border-paper/30 pb-0.5 transition-colors hover:border-clay hover:text-sand"
            >
              bonjour@maisonkora.studio
            </a>
          </div>
          <nav aria-label="Pied de page">
            <h2 className="text-xs font-semibold tracking-[0.25em] text-paper/50 uppercase">Explorer</h2>
            <ul className="mt-4 space-y-1.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-sand">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.p
          className="mt-20 font-display text-[17.5vw] leading-[0.8] font-light tracking-[-0.06em] whitespace-nowrap md:mt-28 lg:text-[min(17.5vw,18rem)]"
          initial={{ y: '40%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        >
          Maison<span className="text-clay">·</span>Kora
        </motion.p>

        <div className="flex flex-col gap-2 border-t border-paper/15 py-6 text-xs text-paper/50 sm:flex-row sm:justify-between">
          <p>© {year} Maison Kora — studio fictif, site de démonstration.</p>
          <p>Visuels générés en SVG · Polices Fraunces &amp; Manrope (SIL OFL)</p>
        </div>
      </div>
    </footer>
  )
}
