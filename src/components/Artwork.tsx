import type { Palette } from '../data/content'

// Visuels générés en SVG : des compositions d'arches, de cercles et de plans,
// comme des maquettes d'architecture vues de face. Aucune photo à créditer,
// un poids minime et un rendu net à toutes les tailles.

const palettes: Record<Palette, { bg: string; a: string; b: string; c: string }> = {
  clay: { bg: '#c4572e', a: '#e9a27c', b: '#7e2f15', c: '#f1ebe1' },
  moss: { bg: '#5d6b4f', a: '#a8b38f', b: '#2f3a27', c: '#e6ddcf' },
  sand: { bg: '#d9b88f', a: '#f1e2c8', b: '#9a6b3c', c: '#c4572e' },
  ink: { bg: '#26221e', a: '#5a4f44', b: '#0d0b0a', c: '#d9b88f' },
}

type Props = {
  palette: Palette
  variant: number
  className?: string
  title?: string
}

export function Artwork({ palette, variant, className, title }: Props) {
  const p = palettes[palette]
  const id = `art-${palette}-${variant}`

  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.a} />
          <stop offset="1" stopColor={p.bg} />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.b} stopOpacity="0.9" />
          <stop offset="1" stopColor={p.b} stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#${id}-sky)`} />
      {variant % 5 === 0 && (
        <>
          <circle cx="290" cy="130" r="58" fill={p.c} opacity="0.9" />
          <path d="M60 500V250a90 90 0 0 1 180 0v250Z" fill={`url(#${id}-shade)`} />
          <path d="M180 500V300a70 70 0 0 1 140 0v200Z" fill={p.b} />
          <rect x="0" y="440" width="400" height="60" fill={p.b} opacity="0.6" />
        </>
      )}
      {variant % 5 === 1 && (
        <>
          <rect x="70" y="90" width="260" height="410" fill={p.b} opacity="0.35" />
          <path d="M120 500V220a80 80 0 0 1 160 0v280Z" fill={p.c} opacity="0.85" />
          <circle cx="200" cy="240" r="34" fill={p.bg} />
          <rect x="0" y="420" width="400" height="80" fill={p.b} />
        </>
      )}
      {variant % 5 === 2 && (
        <>
          <circle cx="200" cy="230" r="150" fill={p.c} opacity="0.85" />
          <rect x="40" y="300" width="320" height="200" fill={p.b} />
          <rect x="90" y="340" width="60" height="160" fill={p.a} />
          <rect x="250" y="340" width="60" height="160" fill={p.a} />
        </>
      )}
      {variant % 5 === 3 && (
        <>
          <path d="M0 330 L130 210 L260 330 Z" fill={p.a} opacity="0.6" />
          <path d="M140 500V260a80 80 0 0 1 160 0v240Z" fill={p.c} opacity="0.9" />
          <path d="M170 500V280a50 50 0 0 1 100 0v220Z" fill={p.b} />
          <circle cx="90" cy="110" r="26" fill={p.c} />
        </>
      )}
      {variant % 5 === 4 && (
        <>
          <rect x="40" y="60" width="150" height="190" fill={p.c} opacity="0.9" />
          <rect x="210" y="160" width="150" height="190" fill={p.b} opacity="0.8" />
          <circle cx="285" cy="255" r="40" fill={p.a} />
          <rect x="0" y="390" width="400" height="110" fill={p.b} />
        </>
      )}
    </svg>
  )
}
