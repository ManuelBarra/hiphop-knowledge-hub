// Blog Posts Data - HH4LIFE

export type BlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  category: 'historia' | 'tecnica' | 'cultura' | 'entrevistas' | 'eventos'
  tags: string[]
  authorName: string
  published: boolean
  featured: boolean
  views: number
  createdAt: string
  publishedAt: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'origenes-del-hip-hop-bronx-1973',
    title: 'Los Origenes del Hip Hop: Bronx, 1973',
    excerpt: 'Como una fiesta en el South Bronx cambio la musica y la cultura para siempre. La historia de DJ Kool Herc y el nacimiento de un movimiento.',
    content: `
# Los Origenes del Hip Hop: Bronx, 1973

El 11 de agosto de 1973, en el 1520 Sedgwick Avenue del South Bronx, nacio una revolucion cultural que cambiaria el mundo para siempre.

## La Fiesta que Cambio Todo

Clive Campbell, mejor conocido como **DJ Kool Herc**, junto a su hermana Cindy, organizaron una fiesta de regreso a clases. Lo que nadie sabia era que esa noche marcaria el nacimiento del Hip Hop.

Herc, nacido en Jamaica, trajo consigo la tradicion de los sound systems jamaicanos. Pero hizo algo revolucionario: en lugar de tocar las canciones completas, aislo los "breaks" - las secciones instrumentales donde los bateristas brillaban.

## El Merry-Go-Round

Usando dos copias del mismo disco en dos tornamesas, Herc creo lo que llamo el "Merry-Go-Round" (carrusel). Esta tecnica le permitia extender los breaks indefinidamente, creando un loop continuo de ritmo puro.

> "Yo sabia que a la gente le gustaba el break. Asi que pense, por que no extenderlo?" - DJ Kool Herc

## Los Elementos Nacen

De esa noche surgieron los cuatro elementos fundamentales:

1. **DJing** - El arte de manipular discos
2. **MCing** - Los primeros MCs animaban la fiesta
3. **Breaking** - Los B-Boys bailaban durante los breaks
4. **Graffiti** - La expresion visual ya existia en las calles

## El Legado

50 anos despues, el Hip Hop es la cultura juvenil mas influyente del planeta. Desde aquella fiesta en el Bronx hasta los charts globales, el viaje ha sido extraordinario.

Pero nunca olvidemos: todo comenzo con un DJ, dos tornamesas, y un sueno de hacer bailar al barrio.

---

*"Hip Hop es algo que vives, no algo que haces"* - KRS-One
    `,
    coverImage: '/blog/bronx-1973.jpg',
    category: 'historia',
    tags: ['historia', 'dj kool herc', 'bronx', 'origenes'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: true,
    views: 1250,
    createdAt: '2024-01-15T10:00:00Z',
    publishedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    slug: 'guia-basica-beatmaking-principiantes',
    title: 'Guia Basica de Beatmaking para Principiantes',
    excerpt: 'Todo lo que necesitas saber para empezar a producir beats de Hip Hop. Desde elegir tu DAW hasta crear tu primer patron de bateria.',
    content: `
# Guia Basica de Beatmaking para Principiantes

Bienvenido al mundo de la produccion musical. Si siempre quisiste crear tus propios beats, esta guia es para ti.

## Eligiendo Tu DAW

Un DAW (Digital Audio Workstation) es el software donde crearas tu musica. Las opciones mas populares son:

- **FL Studio** - Favorito de muchos productores de Hip Hop
- **Ableton Live** - Excelente para experimentacion
- **Logic Pro** - Opcion premium para Mac
- **GarageBand** - Gratuito y perfecto para empezar

Mi recomendacion: empieza con lo que tengas disponible. Todos pueden crear hits.

## Los Elementos de un Beat

### 1. Kick (Bombo)
El corazon del beat. En Hip Hop clasico, el kick suele caer en los tiempos 1 y 3.

### 2. Snare (Caja)
El backbeat. Generalmente en tiempos 2 y 4.

### 3. Hi-Hats
Dan movimiento y groove. Pueden ser simples o complejos.

### 4. Bass (Bajo)
El fundamento armonico. Desde 808s hasta bajos de sintetizador.

## Tu Primer Beat

\`\`\`
Tempo: 90 BPM
Compas: 4/4

Kick:  X . . . X . . . X . . . X . . .
Snare: . . . . X . . . . . . . X . . .
HiHat: X . X . X . X . X . X . X . X .
\`\`\`

Experimenta moviendo el kick. Ahi esta el groove.

## Consejos Finales

1. **Escucha activamente** - Analiza tus beats favoritos
2. **Practica diario** - Aunque sean 30 minutos
3. **No te compliques** - Simple puede ser poderoso
4. **Comparte tu trabajo** - El feedback es oro

El unico mal beat es el que nunca hiciste. Empieza hoy.
    `,
    coverImage: '/blog/beatmaking.jpg',
    category: 'tecnica',
    tags: ['produccion', 'beatmaking', 'daw', 'principiantes'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: true,
    views: 890,
    createdAt: '2024-02-01T14:00:00Z',
    publishedAt: '2024-02-01T14:00:00Z'
  },
  {
    id: '3',
    slug: 'filosofia-hip-hop-krs-one',
    title: 'La Filosofia del Hip Hop segun KRS-One',
    excerpt: 'Exploramos el H-LAW y los principios fundamentales que definen al Hip Hop como mas que musica: un estilo de vida.',
    content: `
# La Filosofia del Hip Hop segun KRS-One

Lawrence Parker, conocido como KRS-One (Knowledge Reigns Supreme Over Nearly Everyone), no es solo un MC legendario. Es el filosofo del Hip Hop.

## Mas que Musica

Para KRS-One, el Hip Hop no es un genero musical. Es:

- Una cultura
- Un estilo de vida
- Una conciencia colectiva
- Un movimiento espiritual

> "Rap es algo que haces. Hip Hop es algo que vives."

## El H-LAW

KRS-One desarrollo el Hip Hop Lives and Works (H-LAW), un marco filosofico que incluye:

### Los 9 Elementos

1. Breaking
2. MCing
3. DJing
4. Graffiti
5. Knowledge
6. Beatboxing
7. Street Fashion
8. Street Language
9. Street Entrepreneurship

### La Declaracion de Paz del Hip Hop

En 2001, las Naciones Unidas reconocieron la "Declaracion de Paz del Hip Hop" creada por KRS-One. Sus 18 principios guian a la cultura hacia:

- La paz
- El respeto
- La unidad
- El amor

## La Responsabilidad del Hip Hopper

Segun KRS-One, quien vive el Hip Hop tiene la responsabilidad de:

1. **Preservar la cultura** - Conocer y respetar la historia
2. **Elevar la conciencia** - Usar la plataforma para educar
3. **Unir comunidades** - El Hip Hop no tiene fronteras
4. **Vivir los principios** - No solo rapear sobre ellos

## El Templo del Hip Hop

En 2009, KRS-One fundo el Temple of Hip Hop, una organizacion dedicada a preservar y promover la cultura en su forma mas pura.

---

El Hip Hop no murio. Evolucionamos. Y con cada nueva generacion, los principios permanecen.

*"Real recognize real"*
    `,
    coverImage: '/blog/krs-one.jpg',
    category: 'cultura',
    tags: ['filosofia', 'krs-one', 'temple of hip hop', 'cultura'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: false,
    views: 567,
    createdAt: '2024-02-15T09:00:00Z',
    publishedAt: '2024-02-15T09:00:00Z'
  },
  {
    id: '4',
    slug: 'scratching-101-tecnicas-basicas',
    title: 'Scratching 101: Las Tecnicas Basicas que Todo DJ Debe Conocer',
    excerpt: 'Desde el baby scratch hasta el transformer. Aprende las tecnicas fundamentales de scratching paso a paso.',
    content: `
# Scratching 101: Las Tecnicas Basicas

El scratching es el arte de manipular el vinilo para crear sonidos ritmicos y melodicos. Aqui estan las tecnicas esenciales.

## Equipo Necesario

- Tornamesa con buen torque
- Mixer con crossfader de calidad
- Slipmats
- Discos de scratch (battle records)

## Las Tecnicas Fundamentales

### 1. Baby Scratch
La base de todo. Mueve el disco hacia adelante y atras sin tocar el fader.

**Practica:** 15 minutos diarios hasta que sea natural.

### 2. Scribble
Movimientos muy rapidos y cortos. Como si estuvieras "garabateando" con el disco.

### 3. Tear
Divide el movimiento en partes. Forward-stop-back crea un sonido unico.

### 4. Chirp
Usa el crossfader para cortar el sonido al final del movimiento.

Patron: Disco adelante + cerrar fader + disco atras + abrir fader

### 5. Transformer
El scratch mas iconico. Cortes rapidos con el fader mientras mueves el disco.

Click-click-click mientras el disco se mueve.

## La Practica

### Semana 1-2: Baby Scratch
- Con el beat
- Fuera del beat
- Diferentes velocidades

### Semana 3-4: Chirp
- Combina con baby scratch
- Practica el timing del fader

### Semana 5+: Transformer
- Empieza lento
- Aumenta velocidad gradualmente

## Consejos de los Pros

1. **DJ Qbert:** "Practica sin musica primero"
2. **DJ Craze:** "El fader es tu instrumento"
3. **DJ A-Trak:** "Graba tu practica y escuchala"

---

El scratching es un instrumento. Toma anos dominarlo, pero el viaje vale cada segundo.
    `,
    coverImage: '/blog/scratching.jpg',
    category: 'tecnica',
    tags: ['djing', 'scratching', 'tecnicas', 'tutorial'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: false,
    views: 423,
    createdAt: '2024-03-01T11:00:00Z',
    publishedAt: '2024-03-01T11:00:00Z'
  },
  {
    id: '5',
    slug: 'graffiti-de-ilegal-a-arte',
    title: 'Graffiti: De Ilegal a las Galerias de Arte',
    excerpt: 'La evolucion del graffiti desde las calles del Bronx hasta las subastas de millones de dolares. La historia de un arte rebelde.',
    content: `
# Graffiti: De Ilegal a las Galerias de Arte

El graffiti comenzo como vandalismo. Hoy, piezas se venden por millones. Como sucedio esta transformacion?

## Los Inicios: Escribiendo en la Ciudad

### TAKI 183
En 1971, el New York Times publico un articulo sobre Demetrius, un mensajero griego-americano que firmaba "TAKI 183" por toda la ciudad. Ese articulo disparo una explosion.

### La Competencia
Pronto, cientos de jovenes competian por:
- Cantidad de tags
- Lugares mas visibles
- Estilos mas elaborados

## La Evolucion del Estilo

### Tags → Throw-ups → Pieces

1. **Tag** - La firma basica
2. **Throw-up** - Letras con relleno rapido
3. **Piece** - Obra elaborada con colores

### Wild Style
El estilo mas complejo. Letras entrelazadas, flechas, conexiones. Casi ilegible pero visualmente impactante.

## De las Calles a las Galerias

### 1980s: Fun Gallery
Galeristas como Patti Astor comenzaron a exhibir graffiti. Artistas como:
- Jean-Michel Basquiat
- Keith Haring
- Fab 5 Freddy

### El Crossover
Basquiat paso de pintar en la calle a colaborar con Warhol y vender obras por millones.

## Hoy: Un Arte Reconocido

### Banksy
El artista anonimo que vende obras por $12 millones y las destruye en vivo.

### Museos Dedicados
- Museum of Graffiti (Miami)
- Street Art Museum (Amsterdam)

### Marcas y Corporaciones
Nike, Louis Vuitton, y cientos de marcas colaboran con escritores de graffiti.

## El Debate Continua

Muchos puristas argumentan que el graffiti pierde su esencia cuando se comercializa. Otros celebran el reconocimiento.

Lo que es innegable: el arte nacido en los trenes del subway de Nueva York cambio la cultura visual del mundo.

---

*"El graffiti es una de las pocas herramientas que tienes si no tienes casi nada"* - Banksy
    `,
    coverImage: '/blog/graffiti-art.jpg',
    category: 'cultura',
    tags: ['graffiti', 'arte urbano', 'historia', 'cultura'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: false,
    views: 678,
    createdAt: '2024-03-15T15:00:00Z',
    publishedAt: '2024-03-15T15:00:00Z'
  },
  {
    id: '6',
    slug: 'breaking-olimpiadas-paris-2024',
    title: 'Breaking en los Juegos Olimpicos: Un Nuevo Capitulo',
    excerpt: 'Por primera vez, el breaking sera deporte olimpico. Que significa esto para la cultura y los B-Boys del mundo?',
    content: `
# Breaking en los Juegos Olimpicos

En Paris 2024, el breaking hara su debut olimpico. Es un momento historico que divide opiniones.

## Como Llegamos Aqui

### El Camino Olimpico

1. **2018** - El COI anuncia interes en deportes urbanos
2. **2019** - Breaking incluido provisionalmente para Paris 2024
3. **2020** - Confirmacion oficial
4. **2024** - Debut en Paris

### El Formato

- **Competidores:** 16 B-Boys y 16 B-Girls
- **Formato:** Batallas 1 vs 1
- **Jueces:** Panel de expertos con sistema de puntuacion

## La Controversia

### A Favor
- Reconocimiento global
- Oportunidades economicas para B-Boys
- Nueva generacion inspirada
- Preservacion de la cultura

### En Contra
- Perdida de la esencia callejera
- Sistema de puntuacion subjetivo
- Comercializacion excesiva
- No representa la cultura completa

## Voces de la Comunidad

> "Es un sueno hecho realidad para nuestra cultura" - Storm

> "El breaking no necesita validacion olimpica" - Ken Swift

## Que Significa para el Futuro

### Positivo
- Mas escuelas de breaking
- Patrocinios para breakers
- Cobertura mediatica global

### Preocupaciones
- Estandarizacion del estilo
- Perdida de la batalla callejera
- Enfoque en competencia vs comunidad

## El Debate Continua

Lo que es seguro: millones veran breaking por primera vez. Como la comunidad maneja este momento definira el futuro de la disciplina.

El breaking nacio en las calles. Puede sobrevivir las Olimpiadas y mantener su alma?

Solo el tiempo lo dira.

---

*"No importa donde bailes. Lo que importa es que bailes con corazon"*
    `,
    coverImage: '/blog/breaking-olympics.jpg',
    category: 'eventos',
    tags: ['breaking', 'olimpiadas', 'paris 2024', 'competencia'],
    authorName: 'HH4LIFE Team',
    published: true,
    featured: true,
    views: 1023,
    createdAt: '2024-04-01T08:00:00Z',
    publishedAt: '2024-04-01T08:00:00Z'
  }
]

// Helper functions
export function getPublishedPosts(): BlogPost[] {
  return BLOG_POSTS.filter(post => post.published)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getFeaturedPosts(): BlogPost[] {
  return BLOG_POSTS.filter(post => post.published && post.featured)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(post => post.slug === slug && post.published)
}

export function getPostsByCategory(category: string): BlogPost[] {
  return BLOG_POSTS.filter(post => post.published && post.category === category)
}

export function getPostsByTag(tag: string): BlogPost[] {
  return BLOG_POSTS.filter(post => post.published && post.tags.includes(tag))
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  BLOG_POSTS.forEach(post => {
    if (post.published) {
      post.tags.forEach(tag => tags.add(tag))
    }
  })
  return Array.from(tags).sort()
}

export const CATEGORIES = [
  { id: 'historia', name: 'Historia', color: 'from-amber-500 to-orange-500' },
  { id: 'tecnica', name: 'Tecnica', color: 'from-blue-500 to-cyan-500' },
  { id: 'cultura', name: 'Cultura', color: 'from-purple-500 to-pink-500' },
  { id: 'entrevistas', name: 'Entrevistas', color: 'from-green-500 to-emerald-500' },
  { id: 'eventos', name: 'Eventos', color: 'from-red-500 to-rose-500' },
]
