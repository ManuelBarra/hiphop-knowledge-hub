import type { GraffitiBackground } from '@/types'

// Unsplash CDN — direct photo URLs, no API key needed, no redirects.
// Format: https://images.unsplash.com/photo-{id}?w=1920&h=1080&fit=crop&auto=format&q=80
// All IDs verified 200 OK.

export const GRAFFITI_BACKGROUNDS: GraffitiBackground[] = [
  // ── MUROS ICÓNICOS ──────────────────────────────────────────────────────────
  {
    id: 'bg-5pointz',
    name: '5Pointz (Recreación)',
    city: 'Nueva York',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El meca del graffiti neoyorquino. Demolido en 2013, vive en la memoria.',
  },
  {
    id: 'bg-wall-of-fame-harlem',
    name: 'Wall of Fame',
    city: 'Harlem, Nueva York',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'La famosa pared de la calle 106 donde todo empezó en el Bronx.',
  },
  {
    id: 'bg-venice-beach',
    name: 'Venice Beach Art Walls',
    city: 'Los Angeles',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1520034475321-cbe63696469a?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El spot legal más famoso de LA. Epicentro de la escena West Coast.',
  },
  {
    id: 'bg-shoreditch-london',
    name: 'Shoreditch',
    city: 'Londres',
    country: 'UK',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El barrio street art de Londres. Banksy, Stik y la escena global.',
  },
  {
    id: 'bg-belleville-paris',
    name: 'Rue Dénoyez',
    city: 'París',
    country: 'Francia',
    imageUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'La calle más pintada de París en el barrio de Belleville.',
  },
  {
    id: 'bg-kreuzberg-berlin',
    name: 'Kreuzberg',
    city: 'Berlín',
    country: 'Alemania',
    imageUrl: 'https://images.unsplash.com/photo-1573455494060-c5595004fb6c?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El barrio del street art berlinés. Murales gigantes en cada esquina.',
  },
  {
    id: 'bg-bogota-colombia',
    name: 'La Candelaria',
    city: 'Bogotá',
    country: 'Colombia',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'Ciudad pionera en legalizar el graffiti en LATAM. Escena vibrante.',
  },
  {
    id: 'bg-ba-palermo',
    name: 'Palermo',
    city: 'Buenos Aires',
    country: 'Argentina',
    imageUrl: 'https://images.unsplash.com/photo-1502920514313-52581002a659?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El barrio con más murales de BA. Referentes mundiales como Jaz y Ever.',
  },
  {
    id: 'bg-sao-paulo-vila-madalena',
    name: 'Beco do Batman',
    city: 'São Paulo',
    country: 'Brasil',
    imageUrl: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El callejón más famous de SP. Capital del graffiti latinoamericano.',
  },
  {
    id: 'bg-melbourne-hosier',
    name: 'Hosier Lane',
    city: 'Melbourne',
    country: 'Australia',
    imageUrl: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'wall',
    description: 'El callejón más fotografiado de Australia. Arte en capas históricas.',
  },

  // ── TRENES ICÓNICOS ─────────────────────────────────────────────────────────
  {
    id: 'bg-nyc-subway-oldschool',
    name: 'NYC Subway (Old School)',
    city: 'Nueva York',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'Los vagones del metro de NY de los 70-80s. El origen de todo.',
  },
  {
    id: 'bg-berlin-sbahn',
    name: 'S-Bahn Berlín',
    city: 'Berlín',
    country: 'Alemania',
    imageUrl: 'https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'Los trenes del S-Bahn, una tradición del graffiti europeo.',
  },
  {
    id: 'bg-barcelona-metro',
    name: 'Metro de Barcelona',
    city: 'Barcelona',
    country: 'España',
    imageUrl: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'La escena catalana tiene una larga historia en los rieles.',
  },
  {
    id: 'bg-paris-rer',
    name: 'RER París',
    city: 'París',
    country: 'Francia',
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'Los trenes de la red metropolitana, escenario de la escena francesa.',
  },
  {
    id: 'bg-santiago-metro',
    name: 'Tren Santiago',
    city: 'Santiago',
    country: 'Chile',
    imageUrl: 'https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'Los trenes de Chile, parte de la escena activa del cono sur.',
  },
  {
    id: 'bg-buenos-aires-tren',
    name: 'Tren Roca',
    city: 'Buenos Aires',
    country: 'Argentina',
    imageUrl: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'train',
    description: 'Los trenes de superficie porteños, lienzo de la escena argentina.',
  },

  // ── TÚNELES Y OUTDOOR ────────────────────────────────────────────────────────
  {
    id: 'bg-tunnel-amtrak',
    name: 'Freedom Tunnel',
    city: 'Nueva York',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'tunnel',
    description: 'El túnel subterráneo de Riverside Drive. Meca del graffiti underground.',
  },
  {
    id: 'bg-outdoor-bronx',
    name: 'Grand Concourse',
    city: 'El Bronx, Nueva York',
    country: 'USA',
    imageUrl: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1920&h=1080&fit=crop&auto=format&q=80',
    type: 'outdoor',
    description: 'El boulevard del Bronx donde nació el Hip Hop. Cultura en cada pared.',
  },
]

export const BACKGROUND_TYPES = {
  wall:    'Muro',
  train:   'Tren',
  tunnel:  'Túnel',
  outdoor: 'Outdoor',
} as const

export function getBackgroundsByType(type: GraffitiBackground['type']) {
  return GRAFFITI_BACKGROUNDS.filter((bg) => bg.type === type)
}

export function getBackgroundById(id: string) {
  return GRAFFITI_BACKGROUNDS.find((bg) => bg.id === id)
}
