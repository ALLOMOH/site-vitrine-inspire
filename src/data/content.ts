// Contenu du site, séparé de la mise en forme : on peut réécrire les textes
// sans toucher aux composants. Studio, projets et clients sont fictifs.

export type Palette = 'clay' | 'moss' | 'sand' | 'ink'

export const navLinks = [
  { href: '#studio', label: 'Studio' },
  { href: '#services', label: 'Savoir-faire' },
  { href: '#projets', label: 'Projets' },
  { href: '#avis', label: 'Avis' },
]

export const services = [
  {
    title: 'Architecture intérieure',
    text: "Plans, volumes, lumière : nous repensons l'espace pour qu'il serve vos usages avant de servir l'œil.",
    tags: ['Relevés', 'Plans', 'Suivi de chantier'],
  },
  {
    title: 'Identité de lieu',
    text: "Un nom, une signalétique, une matière : l'identité d'un lieu se lit dès le seuil franchi.",
    tags: ['Signalétique', 'Typographie', 'Matériaux'],
  },
  {
    title: 'Mobilier sur mesure',
    text: 'Des pièces dessinées pour un mur, une alcôve, une lumière précise, puis fabriquées avec des artisans locaux.',
    tags: ['Dessin', 'Prototypes', 'Fabrication'],
  },
  {
    title: 'Direction artistique',
    text: 'Photographie, scénographie et récit : nous mettons votre lieu en images comme on raconte une histoire.',
    tags: ['Shooting', 'Scénographie', 'Édition'],
  },
]

export const projects: {
  name: string
  place: string
  year: string
  kind: string
  palette: Palette
  variant: number
}[] = [
  { name: 'Hôtel Lagune', place: 'Grand-Bassam', year: '2026', kind: 'Hôtellerie', palette: 'clay', variant: 0 },
  { name: 'Atelier Baobab', place: 'Dakar', year: '2025', kind: 'Boutique & atelier', palette: 'moss', variant: 1 },
  { name: 'Café des Archives', place: 'Lyon', year: '2025', kind: 'Restauration', palette: 'sand', variant: 2 },
  { name: 'Villa Harmattan', place: 'Marrakech', year: '2024', kind: 'Résidence privée', palette: 'ink', variant: 3 },
  { name: 'Galerie Sable', place: 'Abidjan', year: '2024', kind: "Lieu d'exposition", palette: 'clay', variant: 4 },
]

export const stats = [
  { value: 120, suffix: '+', label: 'lieux dessinés depuis 2014' },
  { value: 14, suffix: '', label: 'pays où nous avons construit' },
  { value: 38, suffix: '', label: 'artisans partenaires' },
  { value: 97, suffix: ' %', label: 'de clients qui reviennent' },
]

export const testimonials = [
  {
    quote:
      "Ils ont écouté pendant des semaines avant de dessiner une seule ligne. Le résultat ressemble à notre hôtel comme s'il avait toujours existé.",
    name: 'Awa Koné',
    role: "Directrice d'hôtel",
  },
  {
    quote:
      'Un chantier tenu, des délais respectés et des artisans formidables. Nos clients nous parlent du lieu avant de nous parler des plats.',
    name: 'Julien Mercier',
    role: 'Restaurateur',
  },
  {
    quote:
      "Maison Kora a trouvé l'équilibre entre notre héritage et ce que nous voulons devenir. On s'y sent chez soi, et pourtant tout est neuf.",
    name: 'Fatou Ndiaye',
    role: 'Fondatrice de boutique',
  },
]
