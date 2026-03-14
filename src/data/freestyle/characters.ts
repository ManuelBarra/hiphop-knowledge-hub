import type { CharacterPair } from '@/types'

export const CHARACTER_PAIRS: CharacterPair[] = [
  // Clásicos de ficción
  { id: 'ch-batman-joker', nameA: 'Batman', nameB: 'Joker', context: 'Héroe vs Villano' },
  { id: 'ch-david-goliat', nameA: 'David', nameB: 'Goliat', context: 'Pequeño vs Gigante' },
  { id: 'ch-sherlock-moriarty', nameA: 'Sherlock Holmes', nameB: 'Moriarty', context: 'Detective vs Criminal' },
  { id: 'ch-rocky-apollo', nameA: 'Rocky', nameB: 'Apollo Creed', context: 'Underdog vs Campeón' },

  // Hip Hop legends
  { id: 'ch-tupac-biggie', nameA: '2Pac', nameB: 'Biggie', context: 'Costa Oeste vs Costa Este' },
  { id: 'ch-eminem-mgk', nameA: 'Eminem', nameB: 'Machine Gun Kelly', context: 'OG vs Nueva Generación' },
  { id: 'ch-jay-nas', nameA: 'Jay-Z', nameB: 'Nas', context: 'Empresario vs Poeta' },
  { id: 'ch-kendrick-drake', nameA: 'Kendrick Lamar', nameB: 'Drake', context: 'Conciencia vs Mainstream' },

  // Roles sociales
  { id: 'ch-maestro-alumno', nameA: 'El Maestro', nameB: 'El Alumno', context: 'Experiencia vs Juventud' },
  { id: 'ch-rico-pobre', nameA: 'El Rico', nameB: 'El Pobre', context: 'Privilegio vs Realidad' },
  { id: 'ch-presidente-pueblo', nameA: 'El Presidente', nameB: 'El Pueblo', context: 'Poder vs Ciudadanía' },
  { id: 'ch-artista-critico', nameA: 'El Artista', nameB: 'El Crítico', context: 'Creación vs Juicio' },
  { id: 'ch-padre-hijo', nameA: 'El Padre', nameB: 'El Hijo', context: 'Tradición vs Rebeldía' },

  // Conceptos abstractos
  { id: 'ch-pasado-futuro', nameA: 'El Pasado', nameB: 'El Futuro', context: 'Nostalgia vs Progreso' },
  { id: 'ch-razon-corazon', nameA: 'La Razón', nameB: 'El Corazón', context: 'Lógica vs Emoción' },
  { id: 'ch-dia-noche', nameA: 'El Día', nameB: 'La Noche', context: 'Luz vs Oscuridad' },
  { id: 'ch-musica-silencio', nameA: 'La Música', nameB: 'El Silencio', context: 'Sonido vs Calma' },
  { id: 'ch-ciudad-campo', nameA: 'La Ciudad', nameB: 'El Campo', context: 'Urbano vs Rural' },

  // Arquetipos
  { id: 'ch-heroe-villano', nameA: 'El Héroe', nameB: 'El Villano', context: 'Bien vs Mal' },
  { id: 'ch-soñador-realista', nameA: 'El Soñador', nameB: 'El Realista', context: 'Imaginación vs Pragmatismo' },
  { id: 'ch-rebelde-sistema', nameA: 'El Rebelde', nameB: 'El Sistema', context: 'Libertad vs Control' },
  { id: 'ch-viejo-joven', nameA: 'El Viejo', nameB: 'El Joven', context: 'Sabiduría vs Energía' },
  { id: 'ch-local-extranjero', nameA: 'El Local', nameB: 'El Extranjero', context: 'Identidad vs Diversidad' },

  // Cultura LATAM
  { id: 'ch-borges-neruda', nameA: 'Borges', nameB: 'Neruda', context: 'Laberinto vs Romance' },
  { id: 'ch-maradona-pele', nameA: 'Maradona', nameB: 'Pelé', context: 'Argentina vs Brasil' },
  { id: 'ch-frida-dali', nameA: 'Frida Kahlo', nameB: 'Dalí', context: 'Dolor vs Surrealismo' },
]

export function getRandomCharacterPair(): CharacterPair {
  return CHARACTER_PAIRS[Math.floor(Math.random() * CHARACTER_PAIRS.length)]
}
