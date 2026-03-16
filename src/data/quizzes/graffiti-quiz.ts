// Quiz GRAFFITI - Hip Hop for Life
import type { QuizQuestion } from '@/types'

export const GRAFFITI_QUIZ: QuizQuestion[] = [
  {
    id: 'gr-q1',
    question: 'Quien es conocido como "el padrino del graffiti"?',
    options: ['TAKI 183', 'DONDI', 'SEEN', 'PHASE 2'],
    correctIndex: 2,
    explanation: 'SEEN es conocido como "The Godfather of Graffiti" por su influencia y longevidad en la escena.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'gr-q2',
    question: 'Que estilo de graffiti utiliza flechas y conexiones como elementos ESTRUCTURALES?',
    options: ['Tag', 'Throw-up', 'Block Letters', 'Wildstyle'],
    correctIndex: 3,
    explanation: 'En Wildstyle, las flechas y conexiones guian el ojo, equilibran el peso visual y "blindan" la pieza.',
    difficulty: 'intermediate',
    level: 'King'
  },
  {
    id: 'gr-q3',
    question: 'Quien fue el pionero del graffiti autoctono en Espana?',
    options: ['SEEN', 'TAKI 183', 'Muelle', 'PHASE 2'],
    correctIndex: 2,
    explanation: 'Juan Carlos Arguello "Muelle" fue el primer writer espanol reconocido, activo en Madrid desde los anos 80.',
    difficulty: 'intermediate',
    level: 'Toy'
  },
  {
    id: 'gr-q4',
    question: 'En la etiqueta de muros de rotacion, cuanto tiempo minimo debe pasar antes de tapar una pieza?',
    options: ['1 dia', '1 semana', '2 semanas', '1 mes'],
    correctIndex: 2,
    explanation: 'La regla general es no tapar piezas de menos de 2 semanas, y nunca si la calidad es superior a la tuya.',
    difficulty: 'advanced',
    level: 'King'
  },
  {
    id: 'gr-q5',
    question: 'Que es un "throw-up"?',
    options: ['Una pieza muy elaborada', 'Letras simples y rapidas, generalmente 2 colores', 'Un tipo de tag', 'Un personaje'],
    correctIndex: 1,
    explanation: 'El throw-up son letras con volumen simple, rapidas de ejecutar, generalmente con 2 colores (outline + fill).',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'gr-q6',
    question: 'Que es un "blackbook"?',
    options: ['Lista de writers enemigos', 'Cuaderno de bocetos del writer', 'Album de fotos de piezas', 'Manual de graffiti'],
    correctIndex: 1,
    explanation: 'El blackbook es el cuaderno de bocetos personal del writer donde desarrolla sus disenos.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'gr-q7',
    question: 'Que significa "bite" o "morder" en la cultura del graffiti?',
    options: ['Hacer piezas muy grandes', 'Copiar el estilo de otro writer sin permiso', 'Pintar muy rapido', 'Usar colores oscuros'],
    correctIndex: 1,
    explanation: 'Bite significa copiar el estilo de otro writer sin permiso, una falta de respeto grave en la cultura.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'gr-q8',
    question: 'Que documental de 1983 es considerado seminal para el graffiti?',
    options: ['Wild Style', 'Style Wars', 'Beat Street', 'Rubble Kings'],
    correctIndex: 1,
    explanation: 'Style Wars (1983) es el documental seminal que capturo la escena del graffiti en Nueva York en su era dorada.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'gr-q9',
    question: 'Que es "can control"?',
    options: ['Guardar las latas', 'Habilidad para controlar el spray (presion, distancia, angulo)', 'Tipo de boquilla', 'Tecnica de mezcla'],
    correctIndex: 1,
    explanation: 'Can control es la habilidad tecnica para controlar el spray: presion, distancia y angulo.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'gr-q10',
    question: 'Quien creo el "bubble style" de letras?',
    options: ['TAKI 183', 'SEEN', 'PHASE 2', 'DONDI'],
    correctIndex: 2,
    explanation: 'PHASE 2 es reconocido como el creador del bubble style, un estilo fundamental en la evolucion del graffiti.',
    difficulty: 'advanced',
    level: 'King'
  },
  {
    id: 'gr-q11',
    question: 'Cuantas variables controla el "can control" tecnico profesional del writer?',
    options: ['2 variables (presion y distancia)', '3 variables (presion, distancia y angulo)', '4 variables (presion, distancia, angulo y velocidad de trazo)', '5 o mas variables'],
    correctIndex: 2,
    explanation: 'El can control profesional domina 4 variables simultaneas: presion sobre la valvula (intensidad del flujo), distancia a la superficie (radio de impacto), angulo de la boquilla (direccion del haz) y velocidad de desplazamiento (densidad del deposito). Cada variable es interdependiente.',
    difficulty: 'expert',
    level: 'Legend'
  },
  {
    id: 'gr-q12',
    question: 'Que metodo de transferencia de boceto se usa en murales de gran formato cuando no hay proyector disponible?',
    options: ['Pantografo', 'Cuadricula de division proporcional (grid method)', 'Calco con papel carbono', 'Plantilla de vinilo'],
    correctIndex: 1,
    explanation: 'El grid method (cuadricula proporcional) consiste en dividir el boceto en una cuadricula y replicar cada celda a escala ampliada en la pared. Es el estandar para exteriores sin electricidad: no requiere tecnologia y puede ejecutarse con cuerda y yeso.',
    difficulty: 'expert',
    level: 'Legend'
  }
]
