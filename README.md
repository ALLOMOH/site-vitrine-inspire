# Maison Kora — site vitrine

**En ligne : https://allomoh.github.io/site-vitrine-inspire/**

Site vitrine d'une page pour un studio de design d'espaces **fictif**. Il est inspiré de l'esthétique éditoriale de
[Locomotive](https://locomotive.ca) (Site du mois sur Awwwards, trois fois Agence de l'année), sans reprendre ni son
contenu, ni sa marque, ni ses images.

## Lancer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types puis construit dans dist/
npm run preview  # sert le build
```

## Pile technique

- React 19, TypeScript, Vite
- Tailwind CSS v4 : la configuration se trouve dans `src/index.css` (`@theme`)
- [Motion](https://motion.dev) : révélations ligne par ligne, parallaxe, aperçu qui suit le curseur, bouton magnétique, compteurs
- [Lenis](https://lenis.darkroom.engineering) : défilement doux
- Polices Fraunces et Manrope, servies en local par Fontsource (licence SIL OFL)

## Structure

```
src/
  App.tsx                 assemblage des sections, MotionConfig (réduction des animations)
  index.css               palette, polices, grain, bandeau défilant
  data/content.ts         tous les textes (modifiables sans toucher aux composants)
  hooks/useSmoothScroll   Lenis, coupé si « moins d'animations »
  components/
    Header, Hero, Marquee, Manifesto, Services, Projects, Stats, Testimonials, Contact, Footer
    Artwork.tsx           visuels d'architecture générés en SVG (aucune photo)
    Reveal.tsx            RevealLines / FadeIn réutilisables
captures/                 captures bureau et mobile
```

## Accessibilité

- `prefers-reduced-motion` : Motion ne garde que les fondus, Lenis est désactivé, le bandeau s'arrête et le texte
  du manifeste s'affiche en entier.
- Lien d'évitement, menu mobile avec `aria-expanded` et fermeture par Échap, accordéon et carrousel accessibles
  au clavier, contrastes AA pour le petit texte.
