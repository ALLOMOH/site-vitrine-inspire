const words = ['Architecture intérieure', 'Identité de lieu', 'Mobilier sur mesure', 'Direction artistique']

/** Bandeau défilant en continu. Le contenu est doublé pour boucler sans saut. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-6 font-display text-4xl font-light italic md:px-10 md:text-6xl">{word}</span>
          <svg viewBox="0 0 24 24" className="size-6 text-clay md:size-8" aria-hidden>
            <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <section aria-label="Nos métiers" className="overflow-hidden border-y border-ink/15 bg-ink py-6 text-paper md:py-9">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
