// Quiz BREAKING - Hip Hop for Life
import type { QuizQuestion } from '@/types'

export const BREAKING_QUIZ: QuizQuestion[] = [
  {
    id: 'br-q1',
    question: 'En que ano fue fundada la Rock Steady Crew?',
    options: ['1973', '1975', '1977', '1980'],
    correctIndex: 2,
    explanation: 'Rock Steady Crew fue fundada en 1977 por Jimmy D y JoJo en el Bronx.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'br-q2',
    question: 'Cual es el footwork mas basico y fundamental que todo B-boy debe dominar primero?',
    options: ['3-step', '6-step', 'CCs', 'Sweeps'],
    correctIndex: 1,
    explanation: 'El 6-step es el footwork mas basico y fundamental, sirve como base para patrones mas complejos.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'br-q3',
    question: 'Que tipo de entrenamiento es CRUCIAL para dominar los freezes?',
    options: ['Cardio intenso', 'Entrenamiento isometrico', 'Levantamiento de pesas', 'Natacion'],
    correctIndex: 1,
    explanation: 'El entrenamiento isometrico fortalece tendones y estabilizadores necesarios para mantener posturas estaticas.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'br-q4',
    question: 'Cuales son los 4 fundamentos del Breaking?',
    options: ['Freezes, Power, Footwork, Toprock', 'Toprock, Footwork, Power Moves, Freezes', 'Power, Freezes, Toprock, Footwork', 'Footwork, Toprock, Freezes, Power'],
    correctIndex: 1,
    explanation: 'Toprock (de pie), Footwork (suelo con manos), Power Moves (dinamicos), Freezes (estaticos) son los 4 fundamentos.',
    difficulty: 'intermediate',
    level: 'Toy'
  },
  {
    id: 'br-q5',
    question: 'Cual es el termino CORRECTO para referirse a este baile?',
    options: ['Breakdance', 'Breaking o B-boying/B-girling', 'Street dance', 'Hip hop dance'],
    correctIndex: 1,
    explanation: '"Breakdance" es un termino comercial de los 80s rechazado por la comunidad. El termino correcto es Breaking o B-boying/B-girling.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'br-q6',
    question: 'Que power move consiste en girar sobre los hombros y espalda con las piernas en V?',
    options: ['Headspin', 'Flare', 'Windmill', 'Backspin'],
    correctIndex: 2,
    explanation: 'El Windmill es el power move iconico donde giras sobre hombros y espalda con las piernas abiertas en V.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'br-q7',
    question: 'En que ano el Breaking debuto en los Juegos Olimpicos?',
    options: ['2020', '2022', '2024', '2028'],
    correctIndex: 2,
    explanation: 'El Breaking debuto como deporte olimpico en Paris 2024.',
    difficulty: 'basic',
    level: 'King'
  },
  {
    id: 'br-q8',
    question: 'Que es un "signature move"?',
    options: ['Cualquier power move', 'Un movimiento unico que identifica a un breaker', 'El primer movimiento del set', 'Un tipo de freeze'],
    correctIndex: 1,
    explanation: 'Un signature move es un movimiento unico y distintivo que identifica a un breaker cuando la gente lo ve.',
    difficulty: 'intermediate',
    level: 'Legend'
  },
  {
    id: 'br-q9',
    question: 'Que se evalua bajo el criterio de "musicalidad" en una batalla?',
    options: ['Solo seguir el ritmo', 'Conexion e interpretacion de la musica', 'Velocidad de movimientos', 'Cantidad de power moves'],
    correctIndex: 1,
    explanation: 'La musicalidad evalua la conexion con la musica, reaccion a breaks, drops y melodias, no solo seguir el beat.',
    difficulty: 'advanced',
    level: 'King'
  },
  {
    id: 'br-q10',
    question: 'Que crew es considerada la mas influyente y longeva del Breaking?',
    options: ['New York City Breakers', 'Dynamic Rockers', 'Rock Steady Crew', 'Zulu Kings'],
    correctIndex: 2,
    explanation: 'Rock Steady Crew, fundada en 1977, es considerada la crew mas influyente y longeva del Breaking.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'br-q11',
    question: 'Cual es el mecanismo biomecanico critico para sostener un Headspin durante mas de 3 segundos?',
    options: ['Fuerza explosiva de biceps para el impulso', 'Tension cervical isometrica y activacion continua del core para estabilizar el eje de rotacion', 'Velocidad maxima del impulso inicial con los brazos', 'Contraccion de los gemelos para generar rotacion'],
    correctIndex: 1,
    explanation: 'El Headspin sostenido requiere tension isometrica del cuello que estabilice el punto de apoyo craneal, y activacion continua del core abdominal y lumbar para mantener el eje de rotacion vertical. Sin esta tension isometrica el eje se desvía y el giro se detiene o el breaker pierde el control.',
    difficulty: 'expert',
    level: 'Legend'
  },
  {
    id: 'br-q12',
    question: 'En competiciones profesionales de Breaking (Red Bull BC One, WDSF), que criterio de puntuacion tiene mayor ponderacion sobre el resto?',
    options: ['Cantidad de power moves ejecutados', 'Creatividad y originalidad del set (variedad y conceptos unicos)', 'Numero de freezes perfectos', 'Velocidad de transicion entre movimientos'],
    correctIndex: 1,
    explanation: 'La creatividad y originalidad es el criterio principal en todas las competiciones de alto nivel. Ejecutar variaciones propias, conceptos unicos y secuencias originales puntua por encima de la cantidad de power moves o freezes. Un set creativo con menos moves tecnicos supera a uno tecnico sin personalidad.',
    difficulty: 'expert',
    level: 'King'
  }
]
