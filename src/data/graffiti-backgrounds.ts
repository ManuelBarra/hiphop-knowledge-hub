import type { GraffitiBackground } from '@/types'

// Unsplash CDN — texturas reales para superficies de graffiti.
// Format: https://images.unsplash.com/photo-{id}?w=1920&h=1080&fit=crop&auto=format&q=80
// All IDs verified 200 OK.

export const GRAFFITI_BACKGROUNDS: GraffitiBackground[] = [
  // ── LADRILLO ──────────────────────────────────────────────────────────────────
  {
    id: 'tex-brick-red',
    name: 'Ladrillo Rojo',
    imageUrl: 'https://images.unsplash.com/photo-1495578942200-c5f5d2137def?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'brick',
    description: 'Pared clásica de ladrillo rojo. La superficie más icónica del graffiti.',
  },
  {
    id: 'tex-brick-white',
    name: 'Ladrillo Blanco',
    imageUrl: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'brick',
    description: 'Ladrillo blanco limpio. Lienzo perfecto para piezas con color.',
  },
  {
    id: 'tex-brick-old',
    name: 'Ladrillo Envejecido',
    imageUrl: 'https://images.unsplash.com/photo-1552240390-5aec540311b4?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'brick',
    description: 'Ladrillo viejo con carácter. Textura irregular con décadas de historia.',
  },
  {
    id: 'tex-brick-industrial',
    name: 'Ladrillo Industrial',
    imageUrl: 'https://images.unsplash.com/photo-1479670612349-3b5dba5179c7?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'brick',
    description: 'Muro de fábrica o almacén. Escala perfecta para pieces grandes.',
  },

  // ── HORMIGÓN ──────────────────────────────────────────────────────────────────
  {
    id: 'tex-concrete-raw',
    name: 'Hormigón Crudo',
    imageUrl: 'https://images.unsplash.com/photo-1750056661722-8381f9012079?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'concrete',
    description: 'Hormigón sin tratar. La base más real para tags y throwups.',
  },
  {
    id: 'tex-concrete-smooth',
    name: 'Hormigón Liso',
    imageUrl: 'https://images.unsplash.com/photo-1633319983758-0dc79af58c0d?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'concrete',
    description: 'Muro liso de hormigón. Superficie uniforme ideal para wildstyle.',
  },
  {
    id: 'tex-concrete-cracked',
    name: 'Hormigón Agrietado',
    imageUrl: 'https://images.unsplash.com/photo-1740715537676-1fdec15c607b?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'concrete',
    description: 'Concreto con grietas y marcas del tiempo. Textura orgánica.',
  },
  {
    id: 'tex-concrete-grey',
    name: 'Cemento Gris',
    imageUrl: 'https://images.unsplash.com/photo-1555794812-7f4102b3773b?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'concrete',
    description: 'Cemento gris neutro. Como un muro de autopista o puente.',
  },

  // ── METAL ─────────────────────────────────────────────────────────────────────
  {
    id: 'tex-metal-rusty',
    name: 'Metal Oxidado',
    imageUrl: 'https://images.unsplash.com/photo-1523447704114-37cea08ee064?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'metal',
    description: 'Superficie metálica oxidada. Textura cruda y raw.',
  },
  {
    id: 'tex-metal-corrugated',
    name: 'Chapa Corrugada',
    imageUrl: 'https://images.unsplash.com/photo-1573028597466-7bc09d5369f3?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'metal',
    description: 'Chapa de metal ondulada. Típica de galpones y laterales de tren.',
  },
  {
    id: 'tex-metal-steel',
    name: 'Acero Industrial',
    imageUrl: 'https://images.unsplash.com/photo-1756758932992-3cac25c395f7?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'metal',
    description: 'Acero cepillado industrial. Superficie fría y metálica.',
  },
  {
    id: 'tex-metal-shutter',
    name: 'Persiana Metálica',
    imageUrl: 'https://images.unsplash.com/photo-1544144220-f7448ec0da24?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'metal',
    description: 'Persiana de comercio. El lienzo nocturno por excelencia.',
  },

  // ── MADERA ────────────────────────────────────────────────────────────────────
  {
    id: 'tex-wood-weathered',
    name: 'Madera Desgastada',
    imageUrl: 'https://images.unsplash.com/photo-1756362401633-b403d11dcefc?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wood',
    description: 'Tablones de madera envejecida por el clima. Textura rústica.',
  },
  {
    id: 'tex-wood-knots',
    name: 'Tabla con Nudos',
    imageUrl: 'https://images.unsplash.com/photo-1720998573320-265e1a5eb5f5?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wood',
    description: 'Madera natural con nudos visibles. Veta marcada.',
  },
  {
    id: 'tex-wood-plywood',
    name: 'Contrachapado',
    imageUrl: 'https://images.unsplash.com/photo-1644925757334-d0397c01518c?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wood',
    description: 'Panel de contrachapado. Superficie lisa de construcción.',
  },
  {
    id: 'tex-wood-fence',
    name: 'Valla de Madera',
    imageUrl: 'https://images.unsplash.com/photo-1554335562-a35d0886a429?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wood',
    description: 'Valla de tablas verticales. El spot del barrio.',
  },
]

export const BACKGROUND_TYPES = {
  brick:    'Ladrillo',
  concrete: 'Hormigón',
  metal:    'Metal',
  wood:     'Madera',
} as const

export function getBackgroundsByType(type: GraffitiBackground['type']) {
  return GRAFFITI_BACKGROUNDS.filter((bg) => bg.type === type)
}

export function getBackgroundById(id: string) {
  return GRAFFITI_BACKGROUNDS.find((bg) => bg.id === id)
}
