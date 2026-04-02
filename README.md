# Hip Hop Knowledge Hub

Academia digital inmersiva para la cultura Hip Hop. Aprende las 6 ramas con un sistema de progresión gamificado, herramientas creativas y comunidad.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript strict**
- **Prisma 5** + **PostgreSQL** vía Supabase (dev: SQLite)
- **NextAuth v5** — JWT, Google + Credentials
- **React Three Fiber + Drei + Postprocessing** — graffiti canvas
- **Tailwind CSS v4** · **Framer Motion** · **Phosphor Icons**
- **Stripe** (suscripciones) · **Resend** (email) · **Supabase Storage** (graffiti)
- **Anthropic SDK** — sistema de agentes IA
- **Sentry** — monitoreo de errores en producción
- **PWA** — service worker + manifest

## Comandos

```bash
# Desarrollo
npm run dev           # localhost:3000
npm run build         # prisma generate + next build
npm run lint          # ESLint

# Tests
npm test              # Jest (jsdom)
npm run test:watch
npm run test:coverage

# Base de datos
npm run db:push       # Aplicar schema sin migración
npm run db:migrate    # Crear migración + aplicar
npm run db:studio     # Prisma GUI
npm run db:seed       # Seed inicial
```

## Variables de entorno

Copia `.env.example` → `.env` y rellena los valores. Ver `.env.example` para instrucciones por servicio.

Obligatorias: `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_BASE_URL`
Para graffiti: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
Para IA: `ANTHROPIC_API_KEY`
Opcionales: Google OAuth, Stripe, Resend, Sentry

## Arquitectura

### Rutas principales

| Ruta | Descripción |
|---|---|
| `/doforlove/[branchId]` | Currículo por rama (lecciones, quiz) |
| `/doforlove/machines` | Tutoriales de máquinas (MPC, SP-404, etc.) |
| `/graffiti` | Galería del muro graffiti |
| `/graffiti/create` | Canvas 3D para pintar |
| `/hiphop-heads` | Perfiles de artistas (premium) |
| `/tools/bar-counter` | Analizador de barras y rimas |
| `/tools/freestyle` | Entrenador de freestyle con beats |
| `/tools/machines` | Tutoriales interactivos de máquinas |
| `/games/pasapalabra` | Pasapalabra Hip Hop |
| `/games/drinking` | Juego de bebidas Hip Hop |
| `/crews` | Sistema de crews / equipos |
| `/leaderboard` | Tabla de clasificación |
| `/blog` | Blog con editor Tiptap |
| `/artist/dashboard` | Panel del artista |
| `/sello` | Sección del sello discográfico |
| `/pricing` | Planes premium |
| `/profile` | Perfil del usuario |
| `/resources` | Glosario, bibliografía, documentales |
| `/admin` | Panel de administración |

### Estructura de directorios

```
src/
├── app/
│   ├── api/                      # Endpoints REST
│   ├── admin/                    # Panel admin (blog, users, graffiti, promos, artists, audit)
│   ├── doforlove/[branchId]/     # Currículo gamificado
│   ├── games/                    # Pasapalabra, Drinking
│   ├── graffiti/                 # Wall + canvas /create
│   ├── hiphop-heads/             # Directorio de artistas premium
│   ├── tools/                    # Bar counter, Freestyle, Machines
│   ├── crews/                    # Sistema de crews
│   ├── artist/dashboard/         # Dashboard para artistas
│   ├── sello/                    # Sello discográfico
│   ├── blog/, certificate/, leaderboard/, pricing/, profile/, resources/
│   └── auth/                     # Login, register, verify, reset-password
├── components/
│   ├── graffiti/                 # SprayCanvas, CanvasToolbar, BackgroundSelector, CapSelector, ColorPalette
│   ├── lesson/                   # VideoEmbed, ExerciseTracker, Timeline, GlossaryCard
│   ├── agents/                   # UI de agentes IA
│   ├── bar-analyzer/             # Componentes del analizador
│   ├── freestyle/                # UI del entrenador freestyle
│   ├── home/                     # Secciones de la landing
│   ├── providers/                # Session, Theme, etc.
│   └── ui/                       # NeonButton, CustomCursor, Toast, ThemeToggle
├── data/
│   ├── curriculum/               # mcing.ts, djing.ts, breaking.ts, graffiti.ts, knowledge.ts, production.ts
│   ├── quizzes/                  # Un archivo por rama
│   ├── resources/                # glossary.ts, documentaries.ts, bibliography.ts
│   ├── freestyle/                # Beats y palabras para freestyle
│   ├── artists.ts                # Data de Hip Hop Heads
│   └── graffiti-backgrounds.ts / machines.ts / spray-caps.ts / spray-colors.ts
├── lib/
│   ├── agents/                   # Sistema de agentes IA (Anthropic SDK)
│   │   ├── core/                 # agent-types.ts, agent-context.ts, agent-memory.ts
│   │   ├── money-brain.ts        # Agente monetización
│   │   └── street-mentor.ts      # Agente mentoría
│   ├── bar-analyzer/             # Lógica análisis de barras/sílabas/rimas
│   ├── freestyle/                # Lógica del entrenador freestyle
│   ├── hooks/                    # useUserProgress, useCurriculumProgress, useTheme
│   ├── auth.ts                   # Configuración NextAuth
│   ├── prisma.ts                 # Singleton Prisma
│   ├── spray-engine.ts           # Física de partículas de spray
│   ├── rate-limit.ts             # Token-bucket (Prisma-backed)
│   ├── supabase-storage.ts       # Subida de imágenes graffiti
│   ├── stripe.ts / stripe-client.ts
│   └── env.ts                    # Validación de variables de entorno
└── types/                        # Tipos TypeScript compartidos + helpers XP
```

### API routes completas

| Route | Método | Descripción |
|---|---|---|
| `/api/progress` | POST | Añadir XP al usuario |
| `/api/quiz` | POST | Enviar intento de quiz |
| `/api/lessons/[lessonId]/complete` | POST | Marcar lección completada |
| `/api/exercises/[exerciseId]/complete` | POST | Marcar ejercicio completado |
| `/api/certificates/[code]` | GET | Verificar certificado |
| `/api/certificates/generate` | POST | Emitir certificado |
| `/api/graffiti` | GET/POST | Galería del muro |
| `/api/graffiti/[id]` | GET/DELETE | Pieza individual |
| `/api/graffiti/[id]/like` | POST | Like a una pieza |
| `/api/graffiti/[id]/comments` | GET/POST | Comentarios |
| `/api/graffiti/upload` | POST | Subir imagen a Supabase Storage |
| `/api/graffiti/stats` | GET | Estadísticas del muro |
| `/api/agents/[agentId]` | POST | Interactuar con agente IA |
| `/api/tools/bar-analysis` | POST | Analizar barras/rimas |
| `/api/tools/freestyle` | POST | Sesión de freestyle |
| `/api/tools/ai-feedback` | POST | Feedback IA (Claude) |
| `/api/crews` | GET/POST | Listar/crear crews |
| `/api/crews/[crewId]` | GET/PATCH/DELETE | CRUD crew |
| `/api/crews/[crewId]/join` | POST | Unirse a crew |
| `/api/crews/[crewId]/leave` | POST | Salir de crew |
| `/api/artist/profile` | GET/POST/PUT | Perfil de artista |
| `/api/artist/tracks` | GET/POST | Tracks del artista |
| `/api/artist/events` | GET/POST | Eventos del artista |
| `/api/hiphop-heads` | GET | Listado público de artistas |
| `/api/leaderboard` | GET | Tabla de clasificación |
| `/api/documentaries/[docId]/watched` | POST | Marcar documental visto |
| `/api/promo/redeem` | POST | Canjear código promo |
| `/api/stripe/checkout` | POST | Crear sesión Stripe |
| `/api/stripe/portal` | POST | Portal de cliente Stripe |
| `/api/stripe/webhook` | POST | Eventos Stripe |
| `/api/auth/register` | POST | Registro con email |
| `/api/auth/verify` | POST | Verificar email |
| `/api/auth/forgot-password` | POST | Solicitar reset |
| `/api/auth/reset-password` | POST | Cambiar contraseña |
| `/api/achievements` | GET | Logros del usuario |
| `/api/admin/*` | varios | Endpoints solo admin |
| `/api/sello` | GET | Datos del sello |
| `/api/games` | POST | Guardar resultado de juego |

### Modelo de datos (highlights)

- **User** — auth, perfil, premium (`isPremium`, `premiumSource`, `trialEndsAt`, `premiumExpiresAt`)
- **UserProgress → BranchProgress / LessonProgress / ExerciseCompletion / QuizAttempt** — progresión gamificada
- **Certificate** — certificados verificables con código único
- **GraffitiPiece + GraffitiLike + GraffitiComment** — muro social con imágenes en Supabase Storage
- **Artist + ArtistTrack + ArtistEvent** — directorio premium Hip Hop Heads
- **Beat + Producer** — biblioteca de beats para freestyle
- **FreestyleSession + BarAnalysis** — herramientas del MC
- **AgentMemory + AgentOffer + AgentInteraction** — sistema de agentes IA
- **Crew + CrewMember** — sistema de crews con XP compartido
- **PromoCode + PremiumAccess** — acceso premium por Stripe o código
- **BlogPost** — blog con editor Tiptap
- **AdminAuditLog** — log de acciones admin
- **RateLimit** — token-bucket para limitar endpoints

### Currículo

Contenido estático en `src/data/curriculum/` — 6 ramas × ~15–27 lecciones. Cada `Lesson` tiene `LessonContent[]` con tipos: `text | heading | list | quote | tip | exercise | warning | video_embed | audio_example | diagram | comparison | timeline | glossary | formula | practice_routine`.

**Ramas:** `mcing` · `djing` · `breaking` · `graffiti` · `knowledge` · `production`
**Niveles:** Toy (0 XP) → Writer (500) → King (2000) → Legend (5000)
**XP:** Lecciones 25–100 · Ejercicios 10–25 · Quizzes 50–200

### Sistema de agentes IA

Agentes Claude (Anthropic SDK) con memoria persistente en BD:
- **money-brain** — monetización y estrategia premium
- **street-mentor** — mentoría personalizada de aprendizaje
- **graffiti-ai** *(planeado)* — feedback visual de piezas
- **growth-ai** *(planeado)* — crecimiento y engagement

Cada agente usa `AgentContext` (datos del usuario desde Prisma), `AgentMemory` (contexto persistente con TTL) y puede generar `AgentOffer` proactivas.

### Canvas Graffiti

`SprayCanvas.tsx` (R3F) + `spray-engine.ts` (física de partículas). Imágenes guardadas en Supabase Storage (full + thumbnail 400px) vía `/api/graffiti/upload`.

### Auth

NextAuth v5 (JWT). Credentials auto-crea usuario en primer login. Verificación de email vía Resend. Reset de contraseña por email. Sesión incluye `user.id`, `user.role`, `user.isPremium`.

### Premium

- Stripe: suscripciones anuales (Writer / King / Legend)
- Promo codes: acceso lifetime o de artista
- Trial: 7 días gratis desde registro (`trialEndsAt`)
- Admin puede conceder premium manualmente

## Convenciones

- Contenido en **español** (audiencia LATAM)
- Branch IDs en inglés minúscula: `mcing`, `djing`, `breaking`, `graffiti`, `knowledge`, `production`
- Rate limiting: token-bucket Prisma-backed en endpoints públicos
- Admin: `user.role === 'admin'` via `src/lib/admin.ts`
- Imágenes graffiti: Supabase Storage, bucket `graffiti` (público)
