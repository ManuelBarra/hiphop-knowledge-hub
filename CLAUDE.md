# CLAUDE.md

Este archivo proporciona orientación a Claude Code (claude.ai/code) para trabajar con el código de este repositorio.

## Descripción del Proyecto

Hip Hop Knowledge Hub (HHKH) - Academia digital inmersiva para la educación en cultura Hip Hop. La plataforma enseña las 6 ramas del Hip Hop (MCing, DJing, Breaking, Graffiti, Conocimiento, Producción) con un sistema de progresión gamificado (Toy → Writer → King → Legend).

## Comandos

```bash
npm run dev      # Servidor de desarrollo (localhost:3000)
npm run build    # Build de producción
npm run lint     # Ejecutar ESLint
npx prisma db push    # Aplicar cambios del schema a la BD
npx prisma generate   # Regenerar cliente Prisma
npx prisma studio     # Abrir GUI de base de datos
```

## Arquitectura

### Stack Tecnológico
- **Framework:** Next.js 16+ con App Router
- **Gráficos 3D:** React Three Fiber + Drei + Postprocessing
- **Base de datos:** Prisma ORM con SQLite (dev) / PostgreSQL (prod)
- **Auth:** NextAuth.js v5 con proveedores Google + Credentials
- **Estilos:** Tailwind CSS v4 + Framer Motion

### Directorios Principales

```
src/
├── app/                    # Páginas Next.js App Router
│   ├── api/               # Rutas API (endpoints REST)
│   ├── doforlove/         # Páginas del currículo por rama
│   ├── games/             # Juegos interactivos (Pasapalabra, Drinking)
│   ├── graffiti/          # Canvas 3D Graffiti Wall
│   └── certificate/[code] # Verificación pública de certificados
├── components/
│   ├── graffiti/          # Canvas de spray, paleta de colores, caps
│   ├── lesson/            # Componentes educativos (Timeline, VideoEmbed, ExerciseTracker)
│   └── ui/                # UI reutilizable (NeonButton, CustomCursor)
├── data/
│   ├── curriculum/        # Contenido de lecciones por rama (mcing.ts, djing.ts, etc.)
│   ├── quizzes/           # Preguntas de quiz por rama
│   └── resources/         # Glosario, bibliografía, documentales
├── lib/
│   ├── auth.ts            # Configuración NextAuth
│   ├── prisma.ts          # Singleton del cliente Prisma
│   ├── spray-engine.ts    # Física del canvas de graffiti
│   └── hooks/             # React hooks (useUserProgress, useCurriculumProgress)
└── types/                 # Definiciones de tipos TypeScript
```

### Modelo de Datos

El currículo está estructurado como:
- **Ramas** (6): MCing, DJing, Breaking, Graffiti, Knowledge, Production
- **Niveles** (4): Toy (0 XP) → Writer (500) → King (2000) → Legend (5000)
- **Tipos de contenido**: Lecciones, Ejercicios, Quizzes, Documentales

El progreso del usuario se rastrea en Prisma con los modelos: `UserProgress`, `BranchProgress`, `LessonProgress`, `ExerciseCompletion`, `QuizAttempt`, `Certificate`.

### Patrón de Rutas API

Todas las rutas API están en `src/app/api/` y siguen convenciones REST:
- `POST /api/progress` - Actualizar XP/progreso del usuario
- `POST /api/quiz` - Enviar intento de quiz
- `POST /api/lessons/[lessonId]/complete` - Marcar lección completada
- `GET /api/certificates/[code]` - Verificar certificado

### Flujo de Autenticación

NextAuth v5 configurado en `src/lib/auth.ts`. Estrategia JWT con proveedor de credenciales que auto-crea usuarios en el primer login. La sesión incluye `user.id` desde el token.

### Canvas 3D de Graffiti

La simulación de spray en `src/components/graffiti/` usa:
- `SprayCanvas.tsx` - Canvas principal de Three.js
- `spray-engine.ts` - Física para simulación de partículas de spray
- `spray-caps.ts` / `spray-colors.ts` - Tipos de caps y datos de colores

## Convenciones de Código

- El contenido de texto está en español (audiencia objetivo: LATAM)
- Los IDs de rama son en inglés minúscula: `mcing`, `djing`, `breaking`, `graffiti`, `knowledge`, `production`
- Sistema de XP: Lecciones (25-100 XP), Quizzes (50-200 XP según puntuación), Ejercicios (10-25 XP)
