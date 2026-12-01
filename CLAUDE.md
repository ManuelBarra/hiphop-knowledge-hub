# CLAUDE.md

Guía para Claude Code al trabajar con este repositorio.

## Descripción

HH4LIFE (HH4LIFE) — Academia digital inmersiva para cultura Hip Hop. Enseña las 6 ramas (MCing, DJing, Breaking, Graffiti, Conocimiento, Producción) con progresión gamificada (Toy → Writer → King → Legend), herramientas creativas y comunidad.

## Subproyectos en este repo

Además de la app principal (raíz), el repo agrupa dos proyectos independientes del universo hip hop. Cada uno tiene su propio CLAUDE.md, dependencias y comandos; trabaja dentro de su carpeta. Están excluidos del build, lint, tests y deploy del hub (tsconfig, eslint, jest, .vercelignore).

- `store/`: tienda de ropa (Next.js 16 + Stripe Checkout + Printful). Historial importado con `git subtree`.
- `technique-pipeline/`: pipeline Python (YouTube + DeepSeek) que genera un manual de técnicas de producción y un guion.

## Comandos

```bash
npm run dev          # Servidor de desarrollo (localhost:3000)
npm run build        # prisma generate + next build
npm run lint         # ESLint
npm test             # Jest (jsdom)
npm run test:watch
npm run test:coverage

# Base de datos
npm run db:push      # Aplicar schema (sin migración)
npm run db:migrate   # Crear migración + aplicar
npm run db:studio    # Prisma GUI
npm run db:seed      # Seed inicial
```

Tests en `src/__tests__/` — Jest + Testing Library con alias `@/`.

## Stack

- Next.js 16 App Router · React 19 · TypeScript strict
- Prisma 5 — PostgreSQL vía Supabase (dev: SQLite)
- NextAuth v5 — JWT, Google + Credentials
- React Three Fiber + Drei + Postprocessing — canvas graffiti
- Tailwind CSS v4 · Framer Motion · Phosphor Icons
- Stripe (suscripciones) · Resend (email) · Supabase Storage (imágenes graffiti)
- Anthropic SDK (`@anthropic-ai/sdk`) — agentes IA
- Sentry — monitoreo errores producción
- Tiptap — editor blog
- Howler — audio (freestyle trainer)
- PWA (sw.js + manifest.json)

## Estructura de directorios

```
src/
├── app/
│   ├── api/                      # Endpoints REST
│   │   ├── agents/[agentId]/     # Sistema IA
│   │   ├── admin/                # admin: blog, users, graffiti, promos, artists, stats, audit, xp
│   │   ├── artist/               # profile, tracks, events
│   │   ├── auth/                 # register, verify, forgot-password, reset-password
│   │   ├── certificates/         # generate, [code] verify
│   │   ├── crews/                # CRUD + join/leave
│   │   ├── documentaries/        # watched
│   │   ├── exercises/[id]/complete
│   │   ├── games/
│   │   ├── graffiti/             # CRUD + like/comments/upload/stats
│   │   ├── hiphop-heads/
│   │   ├── leaderboard/
│   │   ├── lessons/[id]/complete
│   │   ├── progress/
│   │   ├── promo/redeem/
│   │   ├── quiz/
│   │   ├── sello/
│   │   ├── stripe/               # checkout, portal, webhook
│   │   ├── tools/                # bar-analysis, freestyle, ai-feedback
│   │   └── user/                 # profile, progress, subscription
│   ├── admin/                    # Panel admin (blog, users, graffiti, promos, artists, audit)
│   ├── artist/dashboard/         # Dashboard artista
│   ├── auth/                     # login, register, verify, reset-password
│   ├── blog/[slug]/
│   ├── certificate/[code]/
│   ├── contacto/
│   ├── crews/
│   ├── doforlove/[branchId]/     # Currículo: lessons, quiz
│   ├── doforlove/machines/       # Tutoriales máquinas
│   ├── games/                    # pasapalabra, drinking
│   ├── graffiti/                 # wall + /create (canvas)
│   ├── hiphop-heads/
│   ├── leaderboard/
│   ├── offline/
│   ├── pricing/
│   ├── privacidad/, terminos/
│   ├── profile/
│   ├── resources/
│   ├── sello/
│   └── tools/                    # bar-counter, freestyle, machines
├── components/
│   ├── agents/                   # UI agentes IA
│   ├── bar-analyzer/             # Componentes analizador
│   ├── freestyle/                # UI entrenador freestyle
│   ├── graffiti/                 # SprayCanvas, CanvasToolbar, BackgroundSelector, CapSelector, ColorPalette
│   ├── home/                     # Secciones landing
│   ├── lesson/                   # VideoEmbed, ExerciseTracker, Timeline, GlossaryCard
│   ├── providers/                # Session, Theme
│   └── ui/                       # NeonButton, CustomCursor, Toast, ThemeToggle
├── data/
│   ├── curriculum/               # mcing.ts, djing.ts, breaking.ts, graffiti.ts, knowledge.ts, production.ts
│   ├── quizzes/                  # Un archivo por rama
│   ├── resources/                # glossary.ts, documentaries.ts, bibliography.ts
│   ├── freestyle/                # Beats y palabras
│   ├── artists.ts                # Data Hip Hop Heads (estática)
│   ├── beats.ts                  # Beats freestyle (estáticos)
│   └── graffiti-backgrounds.ts / machines.ts / spray-caps.ts / spray-colors.ts
├── lib/
│   ├── agents/
│   │   ├── core/                 # agent-types.ts, agent-context.ts, agent-memory.ts
│   │   ├── money-brain.ts        # Agente monetización
│   │   └── street-mentor.ts      # Agente mentoría
│   ├── bar-analyzer/             # Lógica sílabas + rimas
│   ├── freestyle/                # Lógica entrenador
│   ├── hooks/                    # useUserProgress, useCurriculumProgress, useTheme
│   ├── auth.ts                   # NextAuth config
│   ├── prisma.ts                 # Singleton Prisma
│   ├── spray-engine.ts           # Física partículas spray
│   ├── rate-limit.ts             # Token-bucket (Prisma RateLimit model)
│   ├── supabase-storage.ts       # Upload imágenes graffiti
│   ├── stripe.ts / stripe-client.ts
│   ├── admin.ts                  # Verificación rol admin
│   └── env.ts                    # Validación vars entorno (Zod)
└── types/                        # Tipos compartidos + helpers XP
    ├── index.ts
    └── next-auth.d.ts            # Extend Session: user.id, user.role, user.isPremium
```

## Modelo de datos (highlights)

**Usuarios y auth:**
- `User` — id, email, password (bcrypt), role (`user`|`admin`), isPremium, premiumSource, trialEndsAt (7d), premiumExpiresAt
- `Account / Session / VerificationToken / PasswordResetToken` — NextAuth

**Progresión:**
- `UserProgress → BranchProgress` — XP total + XP por rama
- `LessonProgress / ExerciseCompletion / QuizAttempt / DocumentaryWatch` — granularidad completa
- `Certificate` — código único `MCING-4X2K9`, verificable públicamente

**Graffiti:**
- `GraffitiPiece` — imageUrl + thumbnailUrl en Supabase Storage, style (tag/throwup/piece/wildstyle/character)
- `GraffitiLike + GraffitiComment` — social
- `GraffitiBackground` — fondos configurables desde BD

**Artistas y beats:**
- `Artist + ArtistTrack + ArtistEvent` — Hip Hop Heads (premium)
- `Producer + Beat` — biblioteca beats freestyle
- `FreestyleSession + BarAnalysis` — herramientas del MC

**IA y comunidad:**
- `Crew + CrewMember` — crews con XP compartido, roles (LEAD/ADMIN/MEMBER)

**Premium y pagos:**
- `PremiumAccess` — source: `stripe`|`promo_code`
- `PromoCode` — batch, isArtist (lifetime Hip Hop Heads)
- `BlogPost` — blog con Tiptap editor
- `AdminAuditLog` — log acciones admin
- `RateLimit` — token-bucket para endpoints públicos

## Patrones importantes

### Currículo (datos estáticos)
Contenido en `src/data/curriculum/` — TypeScript puro, no BD.

**ContentType:** `text | heading | list | quote | tip | exercise | warning | video_embed | audio_example | diagram | comparison | timeline | glossary | formula | practice_routine`

- `video_embed` → usa `videoId` (YouTube ID)
- `diagram` → usa `imageUrl` (suele ser `https://img.youtube.com/vi/{ID}/maxresdefault.jpg`)

**Ramas:** `mcing` · `djing` · `breaking` · `graffiti` · `knowledge` · `production`
**XP:** Lecciones 25–100 · Ejercicios 10–25 · Quizzes 50–200 (proporcional a score)
**LessonCategory:** `fundamentos | tecnica | historia | teoria | practica | profesional | vocabulario | sound-design | conocimiento`

### Auth
NextAuth v5 JWT. Credentials auto-crea usuario en primer login (bcryptjs). Verificación de email + reset por Resend. Sesión extendida en `src/types/next-auth.d.ts`.

### Premium
- Stripe: planes anuales. Webhook activa `isPremium` en el usuario.
- Promo codes: `POST /api/promo/redeem`. `isArtist=true` da acceso lifetime Hip Hop Heads.
- Trial: 7 días gratis desde registro.
- Admin puede conceder/revocar manualmente.

### Rate limiting
Token-bucket persistido en modelo `RateLimit`. Usar `src/lib/rate-limit.ts` en endpoints públicos con IA o graffiti.

### Graffiti canvas
`SprayCanvas.tsx` (R3F) + `spray-engine.ts`. Upload a Supabase Storage bucket `graffiti` (público). Se guarda full + thumbnail 400px. API: `POST /api/graffiti/upload`.

### Analizador de Barras IA (Bar Analyzer)
- Usa Anthropic SDK (`claude-3-5-haiku` o similar)
- Endpoint: `POST /api/tools/v2-ai-analyzer`
- Funciones: Rimas, flow, diccionario de slang, metáforas, referencias culturales y puntuación global.

### Admin
`user.role === 'admin'` verificado via `src/lib/admin.ts`. Todas las rutas `/api/admin/*` validan esto. Acciones auditadas en `AdminAuditLog`.

## Convenciones de código

- Contenido textual en **español** (audiencia LATAM)
- Branch IDs en inglés minúscula: `mcing`, `djing`, `breaking`, `graffiti`, `knowledge`, `production`
- Sin `any` — usar `unknown` + type guard
- Imports con alias `@/` siempre
- Exports nombrados (default export solo en páginas Next.js)
- Validación de entorno en `src/lib/env.ts` (Zod)
