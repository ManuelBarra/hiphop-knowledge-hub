// Quiz DJING - Hip Hop for Life
import type { QuizQuestion } from '@/types'

export const DJING_QUIZ: QuizQuestion[] = [
  {
    id: 'dj-q1',
    question: 'Quien invento la tecnica del Merry-Go-Round en 1973?',
    options: ['Grandmaster Flash', 'Grand Wizard Theodore', 'DJ Kool Herc', 'Afrika Bambaataa'],
    correctIndex: 2,
    explanation: 'DJ Kool Herc invento el Merry-Go-Round en 1520 Sedgwick Avenue, extendiendo los breaks usando dos copias del mismo disco.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'dj-q2',
    question: 'Que tecnica de scratch requiere que el crossfader comience ABIERTO?',
    options: ['Stab', 'Transformer', 'Flare', 'Baby Scratch'],
    correctIndex: 2,
    explanation: 'El Flare comienza con el fader abierto, realizando clics para cortar el sonido mientras el disco se mueve.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'dj-q3',
    question: 'Cuantos dedos se utilizan tipicamente en el Crab Scratch?',
    options: ['1-2', '3-4', '5', 'Solo el pulgar'],
    correctIndex: 1,
    explanation: 'El Crab usa 3-4 dedos (menique, anular, corazon, indice) golpeando el fader contra el pulgar.',
    difficulty: 'advanced',
    level: 'Writer'
  },
  {
    id: 'dj-q4',
    question: 'Que es el TTM en el contexto del Turntablism?',
    options: ['Time To Mix', 'Turntablist Transcription Method', 'Total Track Management', 'Tempo Track Marker'],
    correctIndex: 1,
    explanation: 'TTM (Turntablist Transcription Method) es un sistema de notacion grafica para escribir y leer solos de scratch como partituras.',
    difficulty: 'expert',
    level: 'Legend'
  },
  {
    id: 'dj-q5',
    question: 'Que cultura influyo directamente en el nacimiento del DJing de Hip Hop a traves de Kool Herc?',
    options: ['Cultura disco americana', 'Sound Systems jamaicanos', 'Musica electronica alemana', 'Jazz de Nueva Orleans'],
    correctIndex: 1,
    explanation: 'Kool Herc era jamaicano y trajo la cultura de los Sound Systems al Bronx.',
    difficulty: 'intermediate',
    level: 'King'
  },
  {
    id: 'dj-q6',
    question: 'Que significa BPM?',
    options: ['Beats Per Minute', 'Bass Power Meter', 'Break Point Marker', 'Blend Phase Mode'],
    correctIndex: 0,
    explanation: 'BPM significa Beats Per Minute, la medida de velocidad de la musica.',
    difficulty: 'basic',
    level: 'Toy'
  },
  {
    id: 'dj-q7',
    question: 'Quien invento accidentalmente el scratch en 1975?',
    options: ['DJ Kool Herc', 'Grandmaster Flash', 'Grand Wizard Theodore', 'Afrika Bambaataa'],
    correctIndex: 2,
    explanation: 'Grand Wizard Theodore invento el scratch accidentalmente cuando su madre lo interrumpio y detuvo el disco con la mano.',
    difficulty: 'intermediate',
    level: 'King'
  },
  {
    id: 'dj-q8',
    question: 'Que es el beatmatching?',
    options: ['Crear beats nuevos', 'Sincronizar el tempo de dos canciones', 'Hacer scratches', 'Mezclar generos'],
    correctIndex: 1,
    explanation: 'El beatmatching es sincronizar el tempo (BPM) de dos canciones para mezclarlas sin choques ritmicos.',
    difficulty: 'basic',
    level: 'Writer'
  },
  {
    id: 'dj-q9',
    question: 'El Transformer scratch produce un sonido similar a:',
    options: ['Un pajaro', 'Un robot/maquina', 'Un motor', 'Una campana'],
    correctIndex: 1,
    explanation: 'El Transformer produce un sonido "robotico" al segmentar el sonido en rafagas con clics rapidos del fader.',
    difficulty: 'intermediate',
    level: 'Writer'
  },
  {
    id: 'dj-q10',
    question: 'Que es Beat Juggling?',
    options: ['Hacer malabares con vinilos', 'Crear ritmos nuevos manipulando dos discos', 'Cambiar de BPM rapidamente', 'Mezclar tres canciones'],
    correctIndex: 1,
    explanation: 'Beat Juggling consiste en crear ritmos totalmente nuevos utilizando dos vinilos, deconstruyendo y recomponiendo la musica en vivo.',
    difficulty: 'advanced',
    level: 'Legend'
  }
]
