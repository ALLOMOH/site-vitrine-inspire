import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'

/**
 * En-tête fixe : il se cache quand on descend et revient dès qu'on remonte,
 * pour laisser toute la place au contenu. Sur mobile, un menu plein écran.
 */
export function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(current > previous && current > 160)
    setScrolled(current > 40)
  })

  // Échap ferme le menu mobile.
  useEffect(() => {
    if (!open) {
      return
    }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled && !open ? 'bg-paper/80 backdrop-blur-md' : ''
        } ${open ? 'text-paper' : ''
        }`}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 md:py-5">
          <a href="#top" className="group flex items-center gap-2.5" aria-label="Maison Kora, retour en haut">
            <svg viewBox="0 0 64 64" className="size-8 transition-transform duration-500 group-hover:rotate-[-8deg]">
              <rect width="64" height="64" rx="14" fill="#141210" />
              <path d="M18 46V26a14 14 0 0 1 28 0v20" fill="none" stroke="#F1EBE1" strokeWidth="5" />
              <circle cx="32" cy="27" r="5" fill="#C4572E" />
            </svg>
            <span className="font-display text-xl tracking-tight">Maison Kora</span>
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="group relative text-sm font-medium">
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-ink transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-clay"
            >
              Démarrer un projet
            </a>
          </nav>

          <button
            type="button"
            className="relative z-50 flex size-11 items-center justify-center rounded-full bg-ink text-paper md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-12 text-paper md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-2">
              {[...navLinks, { href: '#contact', label: 'Contact' }].map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-5xl leading-tight"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <p className="mt-10 text-sm text-paper/60">bonjour@maisonkora.studio</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
