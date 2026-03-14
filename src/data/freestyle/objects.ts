import type { FreestyleObject } from '@/types'

export const FREESTYLE_OBJECTS: FreestyleObject[] = [
  // Urbano
  { id: 'obj-micro', name: 'Micrófono', emoji: '🎤' },
  { id: 'obj-spray', name: 'Spray', emoji: '🎨' },
  { id: 'obj-gorra', name: 'Gorra', emoji: '🧢' },
  { id: 'obj-zapatillas', name: 'Zapatillas', emoji: '👟' },
  { id: 'obj-vinilo', name: 'Vinilo', emoji: '💿' },
  { id: 'obj-cadena', name: 'Cadena', emoji: '⛓️' },
  { id: 'obj-grafiti', name: 'Mural', emoji: '🖼️' },
  { id: 'obj-boombox', name: 'Boombox', emoji: '📻' },

  // Cotidiano
  { id: 'obj-reloj', name: 'Reloj', emoji: '⏰' },
  { id: 'obj-espejo', name: 'Espejo', emoji: '🪞' },
  { id: 'obj-llave', name: 'Llave', emoji: '🔑' },
  { id: 'obj-libro', name: 'Libro', emoji: '📖' },
  { id: 'obj-telefono', name: 'Teléfono', emoji: '📱' },
  { id: 'obj-billete', name: 'Billete', emoji: '💵' },
  { id: 'obj-mochila', name: 'Mochila', emoji: '🎒' },
  { id: 'obj-vela', name: 'Vela', emoji: '🕯️' },

  // Naturaleza
  { id: 'obj-luna', name: 'Luna', emoji: '🌙' },
  { id: 'obj-sol', name: 'Sol', emoji: '☀️' },
  { id: 'obj-arbol', name: 'Árbol', emoji: '🌳' },
  { id: 'obj-rio', name: 'Río', emoji: '🏞️' },
  { id: 'obj-fuego', name: 'Fuego', emoji: '🔥' },
  { id: 'obj-piedra', name: 'Piedra', emoji: '🪨' },

  // Simbólico
  { id: 'obj-corona', name: 'Corona', emoji: '👑' },
  { id: 'obj-espada', name: 'Espada', emoji: '⚔️' },
  { id: 'obj-escudo', name: 'Escudo', emoji: '🛡️' },
  { id: 'obj-dado', name: 'Dado', emoji: '🎲' },
  { id: 'obj-mascara', name: 'Máscara', emoji: '🎭' },
  { id: 'obj-brujula', name: 'Brújula', emoji: '🧭' },
  { id: 'obj-bandera', name: 'Bandera', emoji: '🏴' },
  { id: 'obj-puerta', name: 'Puerta', emoji: '🚪' },

  // Instrumentos y música
  { id: 'obj-guitarra', name: 'Guitarra', emoji: '🎸' },
  { id: 'obj-tambor', name: 'Tambor', emoji: '🥁' },
  { id: 'obj-piano', name: 'Piano', emoji: '🎹' },
  { id: 'obj-trompeta', name: 'Trompeta', emoji: '🎺' },

  // Comida LATAM
  { id: 'obj-mate', name: 'Mate', emoji: '🧉' },
  { id: 'obj-taco', name: 'Taco', emoji: '🌮' },
  { id: 'obj-cafe', name: 'Café', emoji: '☕' },
  { id: 'obj-empanada', name: 'Empanada', emoji: '🥟' },
]

export function getRandomObject(): FreestyleObject {
  return FREESTYLE_OBJECTS[Math.floor(Math.random() * FREESTYLE_OBJECTS.length)]
}
