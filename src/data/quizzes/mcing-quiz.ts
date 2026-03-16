// Quiz MCING - Hip Hop for Life
import type { QuizQuestion } from '@/types'

export const MCING_QUIZ: QuizQuestion[] = [
  {
    id: 'mc-q1',
    question: 'Que tecnica de respiracion es OBLIGATORIA para el rap de alto nivel?',
    options: ['Respiracion clavicular', 'Respiracion toracica', 'Respiracion diafragmatica', 'Respiracion nasal continua'],
    correctIndex: 2,
    explanation: 'La respiracion diafragmatica permite el control del flujo de aire necesario para mantener la potencia vocal sin fatigar las cuerdas vocales.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'mc-q2',
    question: 'Que significa "entrar en la caja"?',
    options: ['Rapear dentro de una cabina', 'Hacer que la silaba tonica caiga en el cuarto pulso', 'Usar una caja de ritmos', 'Improvisar dentro de un tema'],
    correctIndex: 1,
    explanation: '"Entrar en la caja" significa que tu rima aterriza con la silaba tonica exactamente en el cuarto pulso del compas, sincronizando con el snare.',
    difficulty: 'intermediate',
    level: 'Toy'
  },
  {
    id: 'mc-q3',
    question: 'Que es un calambur?',
    options: ['Un tipo de rima asonante', 'Fragmentacion silabica que cambia el sentido de la frase', 'Repeticion al inicio de versos', 'Una tecnica de respiracion'],
    correctIndex: 1,
    explanation: 'El calambur es una tecnica donde la reagrupacion de silabas modifica el significado.',
    difficulty: 'advanced',
    level: 'Writer'
  },
  {
    id: 'mc-q4',
    question: 'Cuantas silabas por segundo debe articular un MC nivel King en doble tempo a 90 BPM?',
    options: ['3-4 silabas', '5-6 silabas', '7-8 silabas', '9+ silabas'],
    correctIndex: 3,
    explanation: 'A 90 BPM, ejecutando 20-24 silabas por compas de 2.66 segundos, un King articula casi 9 silabas por segundo.',
    difficulty: 'expert',
    level: 'Legend'
  },
  {
    id: 'mc-q5',
    question: 'Que es el "doubling" en grabacion vocal?',
    options: ['Grabar dos canciones iguales', 'Duplicar la pista de voz para dar grosor', 'Usar dos microfonos', 'Rapear a doble velocidad'],
    correctIndex: 1,
    explanation: 'El doubling consiste en grabar las frases clave en una segunda pista para dar grosor y enfasis estereofonico.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'mc-q6',
    question: 'Cuantas barras tiene un verso estandar de rap?',
    options: ['8 barras', '12 barras', '16 barras', '24 barras'],
    correctIndex: 2,
    explanation: 'El verso estandar de rap tiene 16 barras, aunque puede variar segun el estilo y la estructura de la cancion.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'mc-q7',
    question: 'Que es una anafora?',
    options: ['Rima al final del verso', 'Repeticion al INICIO de varios versos', 'Metafora extendida', 'Pausa ritmica'],
    correctIndex: 1,
    explanation: 'La anafora es la repeticion de una palabra o frase al inicio de varios versos consecutivos.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'mc-q8',
    question: 'En FMS, cual es la nota base de la que parten los jueces?',
    options: ['0', '3', '5', '7'],
    correctIndex: 2,
    explanation: 'En FMS los jueces califican en escala del 0 al 10, partiendo de nota base 5.',
    difficulty: 'advanced',
    level: 'Legend'
  },
  {
    id: 'mc-q9',
    question: 'Que es un "ad-lib"?',
    options: ['Improvisacion completa', 'Exclamaciones de apoyo (yeah, what)', 'Tipo de rima', 'Nombre de un estilo de flow'],
    correctIndex: 1,
    explanation: 'Los ad-libs son exclamaciones de apoyo que dan energia a la pista, situadas en el fondo de la mezcla.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'mc-q10',
    question: 'Que estilo de flow divide el compas en grupos de 3?',
    options: ['Staccato', 'Laid-back', 'Tresillo/Triplet Flow', 'Doble tempo'],
    correctIndex: 2,
    explanation: 'El Tresillo o Triplet Flow, popular en el Trap, divide el compas en grupos de 3.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'mc-q11',
    question: 'En una batalla de freestyle, que define una "replica" exitosa frente al rival?',
    options: ['Repetir las mismas palabras del rival', 'Responder directamente al argumento del rival con mayor creatividad o agudeza', 'Usar vocabulario mas elaborado', 'Rapear mas rapido que el rival'],
    correctIndex: 1,
    explanation: 'Una replica exitosa toma el argumento, insulto o tema del rival y lo rebate, gira o supera con ingenio. No es solo velocidad ni vocabulario: es la capacidad de conectar la respuesta con lo que dijo el oponente.',
    difficulty: 'intermediate',
    level: 'King'
  },
  {
    id: 'mc-q12',
    question: 'Que tecnica lirica consiste en que la misma secuencia de silabas tenga dos significados completamente distintos segun como se agrupe?',
    options: ['Anafora', 'Aliteracion', 'Calambur', 'Polisindeton'],
    correctIndex: 2,
    explanation: 'El calambur es la reagrupacion silabica que genera un segundo significado. Ejemplo: "Es capaz" / "Esca paz". Es una de las figuras mas valoradas en la batalla espanola porque requiere dominio fonico y conceptual simultaneo.',
    difficulty: 'advanced',
    level: 'King'
  }
]
