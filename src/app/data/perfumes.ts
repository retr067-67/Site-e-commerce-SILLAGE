export type ParticleKind = 'leaf' | 'petal' | 'orb';
export type BottleShape = 'tapered' | 'rect' | 'facet';

import catalog from './catalog.json';

export interface Review {
  author: string;
  stars: number;
  text: string;
  when: string;
}

export interface Perfume {
  slug: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  /** Chemin d'une photo détourée (PNG transparent) dans /public, ex. 'images/mayara.png'. Remplace le flacon dessiné. */
  image?: string;
  reviews: Review[];
  name: string;
  line: string;
  family: string;
  tagline: string;
  description: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  sizes: { ml: number; price: number }[];
  theme: {
    bg1: string;
    bg2: string;
    glow: string;
    accent: string;
    particle: ParticleKind;
    particleColors: string[];
    word: string;
  };
  bottle: {
    shape: BottleShape;
    glass: [string, string];
    cap: [string, string];
    labelBg: string;
    labelInk: string;
    labelText: string;
    labelSub: string;
  };
}

// Tout le contenu ci-dessous est du texte provisoire : à remplacer par tes vrais produits.
const RAW: Omit<Perfume, 'sizes'>[] = [
  {
    slug: 'mayara-mystical',
    rating: 4.9,
    reviewCount: 1284,
    badge: 'Best-seller',
    reviews: [
      { author: 'Camille R.', stars: 5, text: "Une fraîcheur verte qui tient toute la journée. On me demande à chaque fois ce que je porte.", when: 'il y a 2 semaines' },
      { author: 'Yanis M.', stars: 5, text: 'Sillage discret mais présent, le musc blanc en fond est superbe.', when: 'il y a 1 mois' },
      { author: 'Inès B.', stars: 4, text: "Très beau parfum de journée. J'aurais aimé un peu plus de tenue en été.", when: 'il y a 3 semaines' },
    ],
    name: 'Mayara',
    line: 'Natural Intense Mystical',
    family: 'Vert · Musqué',
    tagline: 'Une feuille froissée entre les doigts, puis le musc blanc qui reste sur la peau.',
    description:
      "Un sillage frais et lumineux, tout en feuilles et en thé. Mayara s'ouvre sur des notes vertes puis se pose sur un fond musqué et boisé, doux et persistant.",
    notes: {
      top: ['Feuille de thé', 'Citron vert'],
      heart: ['Jasmin blanc', 'Feuille verte'],
      base: ['Musc blanc', 'Cèdre'],
    },
    theme: {
      bg1: '#04191c',
      bg2: '#12766f',
      glow: '#4fd2c2',
      accent: '#9ff0e0',
      particle: 'leaf',
      particleColors: ['#9ff5e4', '#5fd9c6', '#1f9486', '#d9fff7'],
      word: 'Mayara',
    },
    bottle: {
      shape: 'tapered',
      glass: ['#7ceadb', '#2bb3a5'],
      cap: ['#a8f5e8', '#24a090'],
      labelBg: 'transparent',
      labelInk: '#0b4a47',
      labelText: 'MAYARA',
      labelSub: 'NATURAL INTENSE',
    },
  },
  {
    slug: 'sous-bois',
    rating: 4.8,
    reviewCount: 842,
    badge: 'Nouveau',
    reviews: [
      { author: 'Léa D.', stars: 5, text: "On sent vraiment l'humidité de la forêt, c'est addictif.", when: 'il y a 5 jours' },
      { author: 'Hugo P.', stars: 5, text: 'Mon préféré de la collection, profond sans être lourd.', when: 'il y a 2 semaines' },
      { author: 'Sarah K.', stars: 4, text: 'Original et très naturel, parfait pour l\'automne.', when: 'il y a 1 mois' },
    ],
    name: 'Sous-bois',
    line: 'Eau de parfum',
    family: 'Boisé · Mousse',
    tagline: "La forêt après la pluie : l'humus, la mousse, la lumière qui filtre.",
    description:
      'Un parfum de sous-bois humide, vert profond et terreux. Le thé vert ouvre la marche, le patchouli et le vétiver tiennent la longueur.',
    notes: {
      top: ['Thé vert', 'Feuille de figuier'],
      heart: ['Patchouli humide', 'Géranium'],
      base: ['Vétiver', 'Mousse de chêne'],
    },
    theme: {
      bg1: '#050e08',
      bg2: '#2a6a36',
      glow: '#6fcf63',
      accent: '#e8a56d',
      particle: 'leaf',
      particleColors: ['#3f9a4d', '#7cc45f', '#1d5a33'],
      word: 'Sous-bois',
    },
    bottle: {
      shape: 'rect',
      glass: ['#47b865', '#0f5a33'],
      cap: ['#efb07a', '#9a5a2a'],
      labelBg: '#efe7d6',
      labelInk: '#173a24',
      labelText: 'SOUS-BOIS',
      labelSub: 'EAU DE PARFUM',
    },
  },
  {
    slug: 'orchidee-noire',
    rating: 4.7,
    reviewCount: 615,
    reviews: [
      { author: 'Nora A.', stars: 5, text: 'Sensuel et mystérieux, parfait pour les soirées.', when: 'il y a 3 semaines' },
      { author: 'Maxime T.', stars: 5, text: "L'encens est magnifique, la tenue est impressionnante.", when: 'il y a 1 mois' },
      { author: 'Julie C.', stars: 4, text: 'Beaucoup de caractère, il faut aimer les parfums profonds.', when: 'il y a 2 mois' },
    ],
    name: 'Orchidée noire',
    line: 'Eau de parfum',
    family: 'Floral · Ambré',
    tagline: "Un jardin à la tombée de la nuit, fumée d'encens et pétales sombres.",
    description:
      "Une orchidée presque noire, enveloppée d'encens et d'ambre. Sensuel, profond, avec une pointe de poivre en ouverture.",
    notes: {
      top: ['Bergamote', 'Poivre noir'],
      heart: ['Orchidée noire', 'Encens'],
      base: ['Ambre', 'Musc', 'Fève tonka'],
    },
    theme: {
      bg1: '#0d0319',
      bg2: '#5a24a0',
      glow: '#9a63ff',
      accent: '#f0cf7c',
      particle: 'petal',
      particleColors: ['#8a4fd6', '#c79bff', '#471c80'],
      word: 'Orchidée',
    },
    bottle: {
      shape: 'facet',
      glass: ['#a35bff', '#33096f'],
      cap: ['#f6dc8a', '#a37a1c'],
      labelBg: '#14081f',
      labelInk: '#f0cf7c',
      labelText: 'ORCHIDÉE',
      labelSub: 'NOIRE',
    },
  },
  {
    slug: 'griotte',
    rating: 4.8,
    reviewCount: 976,
    badge: 'Coup de cœur',
    reviews: [
      { author: 'Manon G.', stars: 5, text: "Gourmand sans être écœurant, la rose équilibre tout.", when: 'il y a 1 semaine' },
      { author: 'Karim S.', stars: 5, text: 'Offert à ma sœur, elle ne le quitte plus.', when: 'il y a 3 semaines' },
      { author: 'Elisa V.', stars: 4, text: 'Très beau départ cerise, ça se pose doucement.', when: 'il y a 1 mois' },
    ],
    name: 'Griotte',
    line: 'Eau de parfum',
    family: 'Fruité · Gourmand',
    tagline: "La cerise griotte, l'amande amère et une rose qui prend toute la place.",
    description:
      "Gourmand mais jamais sucré : la cerise acidulée rencontre l'amande amère et une rose veloutée. Un parfum de soirée, chaud et enveloppant.",
    notes: {
      top: ['Cerise griotte', 'Amande amère'],
      heart: ['Rose de Turquie', 'Jasmin'],
      base: ['Fève tonka', 'Baume du Pérou', 'Cèdre'],
    },
    theme: {
      bg1: '#16030a',
      bg2: '#9c1228',
      glow: '#ff4d63',
      accent: '#ffc9b8',
      particle: 'petal',
      particleColors: ['#d1203a', '#ff6b7e', '#74102a'],
      word: 'Griotte',
    },
    bottle: {
      shape: 'rect',
      glass: ['#ff5f78', '#9a1028'],
      cap: ['#2b1b1d', '#0b0607'],
      labelBg: '#f6ece6',
      labelInk: '#6d0c1f',
      labelText: 'GRIOTTE',
      labelSub: 'EAU DE PARFUM',
    },
  },
  {
    slug: 'ambre-fume',
    rating: 4.9,
    reviewCount: 503,
    badge: 'Édition limitée',
    reviews: [
      { author: 'Thomas L.', stars: 5, text: 'Un oriental chaleureux, le safran est incroyable.', when: 'il y a 2 semaines' },
      { author: 'Amel F.', stars: 5, text: 'Une vraie signature, je reçois des compliments à chaque sortie.', when: 'il y a 1 mois' },
      { author: 'Paul N.', stars: 5, text: "L'extrait tient plus de douze heures sur moi.", when: 'il y a 5 semaines' },
    ],
    name: 'Ambre fumé',
    line: 'Extrait de parfum',
    family: 'Oriental · Épicé',
    tagline: 'Du safran, du cuir et une fumée dorée qui monte lentement.',
    description:
      "Un oriental dense et chaleureux. Le safran et la cardamome ouvrent sur un cœur de cuir et d'oud, avant un fond d'ambre gris et de vanille.",
    notes: {
      top: ['Safran', 'Cardamome'],
      heart: ['Oud', 'Cuir'],
      base: ['Ambre gris', 'Vanille', 'Patchouli'],
    },
    theme: {
      bg1: '#120a02',
      bg2: '#a8651a',
      glow: '#ffae42',
      accent: '#ffd88f',
      particle: 'orb',
      particleColors: ['#ffcf7a', '#ffb347', '#fff0c8'],
      word: 'Ambre',
    },
    bottle: {
      shape: 'facet',
      glass: ['#ffc56e', '#a85a14'],
      cap: ['#f7e0a0', '#946818'],
      labelBg: '#1a1007',
      labelInk: '#ffd88f',
      labelText: 'AMBRE FUMÉ',
      labelSub: 'EXTRAIT',
    },
  },
];

/** Les prix et contenances viennent de catalog.json : le serveur de paiement lit le même fichier. */
export const PERFUMES: Perfume[] = RAW.map((p) => ({ ...p, sizes: catalog.products[p.slug as keyof typeof catalog.products].sizes }));

export function findPerfume(slug: string): Perfume | undefined {
  return PERFUMES.find((p) => p.slug === slug);
}

export function themeVars(p: Perfume): string {
  const t = p.theme;
  return `--bg1:${t.bg1};--bg2:${t.bg2};--glow:${t.glow};--accent:${t.accent}`;
}

export function notesLine(p: Perfume): string {
  return [p.notes.top[0], p.notes.heart[0], p.notes.base[0]].join(', ');
}

/** Seuil de livraison offerte (en euros). */
export const FREE_SHIPPING: number = catalog.shipping.freeFrom;

/** Frais de livraison en dessous du seuil (en euros). */
export const SHIPPING_FEE: number = catalog.shipping.fee;

/** Passe à false pour masquer toutes les notes et tous les avis (version officielle sans avis réels). */
export const SHOW_REVIEWS = true;
