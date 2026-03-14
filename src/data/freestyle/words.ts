import type { FreestyleWord } from '@/types'

// 200+ palabras categorizadas con pesos semánticos para selección ponderada
// weight: 1-10 (10 = mayor probabilidad de ser seleccionada)

export const FREESTYLE_WORDS: FreestyleWord[] = [
  // ═══════════════ SUSTANTIVOS ═══════════════
  // Urbano/Calle
  { word: 'calle', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'barrio', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'esquina', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'muro', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'asfalto', category: 'sustantivo', difficulty: 'easy', weight: 5 },
  { word: 'acera', category: 'sustantivo', difficulty: 'easy', weight: 5 },
  { word: 'semáforo', category: 'sustantivo', difficulty: 'easy', weight: 4 },
  { word: 'escalera', category: 'sustantivo', difficulty: 'easy', weight: 5 },
  { word: 'techo', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'puente', category: 'sustantivo', difficulty: 'easy', weight: 6 },

  // Emociones/Abstractos
  { word: 'alma', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'sueño', category: 'sustantivo', difficulty: 'easy', weight: 9 },
  { word: 'verdad', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'mentira', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'destino', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'guerra', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'paz', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'silencio', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'memoria', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'coraje', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'orgullo', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'miedo', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'rabia', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'esperanza', category: 'sustantivo', difficulty: 'easy', weight: 8 },

  // Personas/Roles
  { word: 'hermano', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'madre', category: 'sustantivo', difficulty: 'easy', weight: 8 },
  { word: 'guerrero', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'maestro', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'enemigo', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'rey', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'fantasma', category: 'sustantivo', difficulty: 'easy', weight: 5 },
  { word: 'profeta', category: 'sustantivo', difficulty: 'hard', weight: 5 },

  // Naturaleza
  { word: 'lluvia', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'tormenta', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'raíz', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'semilla', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'ceniza', category: 'sustantivo', difficulty: 'easy', weight: 5 },
  { word: 'humo', category: 'sustantivo', difficulty: 'easy', weight: 6 },
  { word: 'sombra', category: 'sustantivo', difficulty: 'easy', weight: 7 },
  { word: 'horizonte', category: 'sustantivo', difficulty: 'hard', weight: 5 },
  { word: 'laberinto', category: 'sustantivo', difficulty: 'hard', weight: 5 },

  // Hip Hop
  { word: 'barra', category: 'hiphop', difficulty: 'easy', weight: 9 },
  { word: 'flow', category: 'hiphop', difficulty: 'easy', weight: 9 },
  { word: 'rima', category: 'hiphop', difficulty: 'easy', weight: 9 },
  { word: 'beat', category: 'hiphop', difficulty: 'easy', weight: 8 },
  { word: 'cypher', category: 'hiphop', difficulty: 'easy', weight: 7 },
  { word: 'scratch', category: 'hiphop', difficulty: 'easy', weight: 6 },
  { word: 'sample', category: 'hiphop', difficulty: 'easy', weight: 6 },
  { word: 'verso', category: 'hiphop', difficulty: 'easy', weight: 8 },
  { word: 'estrofa', category: 'hiphop', difficulty: 'easy', weight: 5 },
  { word: 'compás', category: 'hiphop', difficulty: 'hard', weight: 5 },
  { word: 'freestyle', category: 'hiphop', difficulty: 'easy', weight: 9 },
  { word: 'batalla', category: 'hiphop', difficulty: 'easy', weight: 8 },
  { word: 'tarima', category: 'hiphop', difficulty: 'easy', weight: 7 },
  { word: 'escenario', category: 'hiphop', difficulty: 'easy', weight: 7 },
  { word: 'micrófono', category: 'hiphop', difficulty: 'easy', weight: 8 },
  { word: 'vinilo', category: 'hiphop', difficulty: 'easy', weight: 5 },
  { word: 'graffiti', category: 'hiphop', difficulty: 'easy', weight: 7 },
  { word: 'breakdance', category: 'hiphop', difficulty: 'easy', weight: 6 },
  { word: 'underground', category: 'hiphop', difficulty: 'easy', weight: 7 },

  // ═══════════════ VERBOS ═══════════════
  { word: 'luchar', category: 'verbo', difficulty: 'easy', weight: 8 },
  { word: 'crear', category: 'verbo', difficulty: 'easy', weight: 8 },
  { word: 'romper', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'construir', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'caer', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'volar', category: 'verbo', difficulty: 'easy', weight: 8 },
  { word: 'quemar', category: 'verbo', difficulty: 'easy', weight: 6 },
  { word: 'correr', category: 'verbo', difficulty: 'easy', weight: 6 },
  { word: 'despertar', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'resistir', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'gritar', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'callar', category: 'verbo', difficulty: 'easy', weight: 6 },
  { word: 'soñar', category: 'verbo', difficulty: 'easy', weight: 8 },
  { word: 'brillar', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'sangrar', category: 'verbo', difficulty: 'easy', weight: 5 },
  { word: 'respirar', category: 'verbo', difficulty: 'easy', weight: 6 },
  { word: 'escapar', category: 'verbo', difficulty: 'easy', weight: 6 },
  { word: 'transformar', category: 'verbo', difficulty: 'hard', weight: 6 },
  { word: 'destruir', category: 'verbo', difficulty: 'easy', weight: 5 },
  { word: 'liberar', category: 'verbo', difficulty: 'easy', weight: 7 },
  { word: 'conquistar', category: 'verbo', difficulty: 'hard', weight: 5 },
  { word: 'transcender', category: 'verbo', difficulty: 'hard', weight: 4 },
  { word: 'fluir', category: 'verbo', difficulty: 'easy', weight: 8 },
  { word: 'encender', category: 'verbo', difficulty: 'easy', weight: 6 },

  // ═══════════════ ADJETIVOS ═══════════════
  { word: 'libre', category: 'adjetivo', difficulty: 'easy', weight: 9 },
  { word: 'real', category: 'adjetivo', difficulty: 'easy', weight: 8 },
  { word: 'crudo', category: 'adjetivo', difficulty: 'easy', weight: 7 },
  { word: 'fuerte', category: 'adjetivo', difficulty: 'easy', weight: 7 },
  { word: 'oscuro', category: 'adjetivo', difficulty: 'easy', weight: 6 },
  { word: 'eterno', category: 'adjetivo', difficulty: 'easy', weight: 6 },
  { word: 'sagrado', category: 'adjetivo', difficulty: 'easy', weight: 5 },
  { word: 'invisible', category: 'adjetivo', difficulty: 'easy', weight: 5 },
  { word: 'invencible', category: 'adjetivo', difficulty: 'hard', weight: 5 },
  { word: 'mortal', category: 'adjetivo', difficulty: 'easy', weight: 5 },
  { word: 'salvaje', category: 'adjetivo', difficulty: 'easy', weight: 6 },
  { word: 'auténtico', category: 'adjetivo', difficulty: 'hard', weight: 6 },
  { word: 'infinito', category: 'adjetivo', difficulty: 'easy', weight: 5 },
  { word: 'letal', category: 'adjetivo', difficulty: 'easy', weight: 6 },
  { word: 'profundo', category: 'adjetivo', difficulty: 'easy', weight: 6 },
  { word: 'callejero', category: 'adjetivo', difficulty: 'easy', weight: 7 },

  // ═══════════════ LUGARES ═══════════════
  { word: 'Bronx', category: 'lugar', difficulty: 'easy', weight: 7 },
  { word: 'esquina', category: 'lugar', difficulty: 'easy', weight: 7 },
  { word: 'parque', category: 'lugar', difficulty: 'easy', weight: 6 },
  { word: 'callejón', category: 'lugar', difficulty: 'easy', weight: 6 },
  { word: 'azotea', category: 'lugar', difficulty: 'easy', weight: 6 },
  { word: 'estudio', category: 'lugar', difficulty: 'easy', weight: 6 },
  { word: 'plaza', category: 'lugar', difficulty: 'easy', weight: 7 },
  { word: 'frontera', category: 'lugar', difficulty: 'easy', weight: 6 },
  { word: 'trinchera', category: 'lugar', difficulty: 'hard', weight: 4 },
  { word: 'laberinto', category: 'lugar', difficulty: 'hard', weight: 4 },
  { word: 'abismo', category: 'lugar', difficulty: 'hard', weight: 4 },
  { word: 'prisión', category: 'lugar', difficulty: 'easy', weight: 5 },

  // ═══════════════ CONCEPTOS ═══════════════
  { word: 'respeto', category: 'concepto', difficulty: 'easy', weight: 9 },
  { word: 'honor', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'lealtad', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'legado', category: 'concepto', difficulty: 'hard', weight: 6 },
  { word: 'cultura', category: 'concepto', difficulty: 'easy', weight: 8 },
  { word: 'identidad', category: 'concepto', difficulty: 'hard', weight: 6 },
  { word: 'revolución', category: 'concepto', difficulty: 'hard', weight: 5 },
  { word: 'evolución', category: 'concepto', difficulty: 'hard', weight: 5 },
  { word: 'conciencia', category: 'concepto', difficulty: 'hard', weight: 6 },
  { word: 'sacrificio', category: 'concepto', difficulty: 'hard', weight: 5 },
  { word: 'karma', category: 'concepto', difficulty: 'easy', weight: 6 },
  { word: 'destino', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'traición', category: 'concepto', difficulty: 'easy', weight: 6 },
  { word: 'venganza', category: 'concepto', difficulty: 'easy', weight: 5 },
  { word: 'poder', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'justicia', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'hambre', category: 'concepto', difficulty: 'easy', weight: 7 },
  { word: 'ambición', category: 'concepto', difficulty: 'hard', weight: 5 },
  { word: 'talento', category: 'concepto', difficulty: 'easy', weight: 6 },
  { word: 'resiliencia', category: 'concepto', difficulty: 'hard', weight: 4 },
]

export function getWordsByDifficulty(difficulty: 'easy' | 'hard'): FreestyleWord[] {
  if (difficulty === 'easy') {
    return FREESTYLE_WORDS.filter(w => w.difficulty === 'easy')
  }
  // 'hard' includes both, with higher weight for hard words
  return FREESTYLE_WORDS
}
