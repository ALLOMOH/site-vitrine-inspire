import Lenis from 'lenis'
import { useEffect } from 'react'

/**
 * Défilement doux (Lenis), l'effet « glissé » typique des sites primés.
 * Désactivé si l'utilisateur a demandé moins d'animations : on garde alors
 * le défilement natif du navigateur.
 * Les liens d'ancre (#services…) passent aussi par Lenis pour rester fluides.
 */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) {
      return
    }

    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -16 } })
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    })

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [enabled])
}
