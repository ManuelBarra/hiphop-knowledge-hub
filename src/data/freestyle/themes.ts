import type { FreestyleTheme } from '@/types'

export const FREESTYLE_THEMES: FreestyleTheme[] = [
  // Vida urbana
  { id: 'th-calle', name: 'La Calle', description: 'Vida urbana, esquinas, barrio' },
  { id: 'th-barrio', name: 'El Barrio', description: 'Tu comunidad, vecinos, identidad local' },
  { id: 'th-ciudad', name: 'La Ciudad', description: 'Metrópoli, caos urbano, oportunidades' },
  { id: 'th-noche', name: 'La Noche', description: 'Cuando las luces se apagan y la calle habla' },
  { id: 'th-transporte', name: 'El Transporte', description: 'Bus, metro, caminar, moverse' },

  // Emociones y relaciones
  { id: 'th-amor', name: 'Amor y Desamor', description: 'Relaciones, pasión, ruptura, nostalgia' },
  { id: 'th-familia', name: 'La Familia', description: 'Padres, hermanos, raíces, sacrificio' },
  { id: 'th-amistad', name: 'La Amistad', description: 'Hermandad, lealtad, traición' },
  { id: 'th-soledad', name: 'La Soledad', description: 'Estar solo, reflexión, silencio interior' },
  { id: 'th-rabia', name: 'La Rabia', description: 'Frustración, injusticia, grito interior' },

  // Sociedad y conciencia
  { id: 'th-politica', name: 'Política', description: 'Poder, corrupción, sistemas, cambio' },
  { id: 'th-desigualdad', name: 'Desigualdad', description: 'Ricos y pobres, privilegio, lucha de clases' },
  { id: 'th-educacion', name: 'Educación', description: 'Escuela, aprendizaje, conocimiento real' },
  { id: 'th-libertad', name: 'Libertad', description: 'Ser libre, romper cadenas, expresión' },
  { id: 'th-justicia', name: 'Justicia', description: 'Lo correcto, la ley, la moral' },

  // Hip Hop y cultura
  { id: 'th-hiphop', name: 'Hip Hop', description: 'La cultura, los 4 elementos, la historia' },
  { id: 'th-micro', name: 'El Micrófono', description: 'Tu arma, tu voz, el escenario' },
  { id: 'th-batalla', name: 'La Batalla', description: 'Competencia, rivalidad, respeto' },
  { id: 'th-underground', name: 'Underground', description: 'La escena real, sin mainstream' },
  { id: 'th-oldschool', name: 'Old School', description: 'Los pioneros, las raíces, el legado' },

  // Superación
  { id: 'th-suenos', name: 'Los Sueños', description: 'Metas, aspiraciones, el camino' },
  { id: 'th-superacion', name: 'Superación', description: 'Levantarse, no rendirse, crecer' },
  { id: 'th-tiempo', name: 'El Tiempo', description: 'Pasado, presente, futuro, lo efímero' },
  { id: 'th-memoria', name: 'La Memoria', description: 'Recuerdos, nostalgia, lo que fue' },
  { id: 'th-futuro', name: 'El Futuro', description: 'Lo que viene, tecnología, evolución' },

  // Abstracto y creativo
  { id: 'th-espejo', name: 'El Espejo', description: 'Quién eres realmente, identidad' },
  { id: 'th-fuego', name: 'El Fuego', description: 'Pasión, destrucción, renacimiento' },
  { id: 'th-agua', name: 'El Agua', description: 'Fluir, adaptarse, profundidad' },
  { id: 'th-sombras', name: 'Las Sombras', description: 'Lo oculto, el lado oscuro, misterio' },
  { id: 'th-colores', name: 'Los Colores', description: 'Diversidad, arte, percepción' },

  // Cotidiano
  { id: 'th-comida', name: 'La Comida', description: 'Sabores, hambre, cultura gastronómica' },
  { id: 'th-trabajo', name: 'El Trabajo', description: 'Rutina, esfuerzo, el pan de cada día' },
  { id: 'th-dinero', name: 'El Dinero', description: 'Riqueza, pobreza, ambición, valor real' },
  { id: 'th-tecnologia', name: 'La Tecnología', description: 'Redes sociales, pantallas, desconexión' },
  { id: 'th-deporte', name: 'El Deporte', description: 'Competencia, disciplina, victoria' },

  // Latinoamérica
  { id: 'th-latam', name: 'Latinoamérica', description: 'Identidad latina, unión, diversidad' },
  { id: 'th-migracion', name: 'La Migración', description: 'Partir, buscar mejor vida, raíces' },
  { id: 'th-resistencia', name: 'Resistencia', description: 'Luchar contra el sistema, no callarse' },
  { id: 'th-naturaleza', name: 'La Naturaleza', description: 'Montañas, ríos, tierra, medio ambiente' },
  { id: 'th-fiesta', name: 'La Fiesta', description: 'Celebración, baile, alegría, comunidad' },
]

export function getRandomTheme(): FreestyleTheme {
  return FREESTYLE_THEMES[Math.floor(Math.random() * FREESTYLE_THEMES.length)]
}
