# Hip Hop Knowledge Hub - Roadmap y Pendientes

## Estado Actual del Proyecto: 75% Completo

---

## 1. BUGS CRITICOS (Arreglar Ya)


```

---

## 2. FEATURES FALTANTES (Prometidas pero no implementadas)



### 2.3 Flow Analyzer (Plan King)
- **Estado**: Marcado como "proximo" pero sin fecha

### 2.4 Sistema de Crews
- **Estado**: No implementado
- **Impacto**: Feature social importante para engagement

---

## 3. MEJORAS DE SEGURIDAD

### 3.1 Rate Limiting (URGENTE)
- **Problema**: Ningun endpoint tiene limite de requests
- **Riesgo**:
  - Usuarios pueden farmear XP infinito
  - DoS attacks posibles
- **Solucion**: Implementar `@upstash/ratelimit` o similar

### 3.2 Sanitizacion de inputs
- **Archivos afectados**:
  - `src/app/api/graffiti/[id]/route.ts` - comentarios
  - `src/app/api/admin/posts/route.ts` - slugs de blog
- **Solucion**: Usar libreria como `DOMPurify` o `sanitize-html`

### 3.3 Headers de Seguridad
Agregar en `next.config.ts`:
```typescript
headers: async () => [
  {
    source: '/:path*',
    headers: [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    ],
  },
]
```

### 3.4 Validacion de Variables de Entorno
Crear archivo `src/lib/env.ts`:
```typescript
const requiredEnvVars = [
  'DATABASE_URL',
  'NEXTAUTH_SECRET',
  'NEXTAUTH_URL',
]

requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    throw new Error(`Missing required env var: ${varName}`)
  }
})
```

---

## 4. MEJORAS DE RENDIMIENTO

### 4.1 Indices de Base de Datos (IMPORTANTE)
Agregar en `prisma/schema.prisma`:
```prisma
model BranchProgress {
  // ... campos existentes
  @@index([branchId])
}

model LessonProgress {
  // ... campos existentes
  @@index([lessonId])
}

model GraffitiPiece {
  // ... campos existentes
  @@index([userId])
  @@index([createdAt])
}
```

### 4.2 Compresion de Imagenes de Graffiti
- **Problema**: Thumbnails son copias completas
- **Solucion**: Usar `sharp` para generar thumbnails de 300x300px

### 4.3 Cache en Endpoints de Solo Lectura
```typescript
// Ejemplo para leaderboard
return NextResponse.json(data, {
  headers: {
    'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
  }
})
```

### 4.4 Paginacion en Admin
- `src/app/api/admin/users/route.ts` - sin paginacion
- `src/app/api/admin/stats/route.ts` - carga todo

---

## 5. MEJORAS DE UX

### 5.1 Estados de Carga
- Quiz submission necesita spinner
- Graffiti upload necesita progress bar
- Lesson completion necesita feedback visual

### 5.2 Mensajes de Error Especificos
Cambiar de:
```typescript
return NextResponse.json({ error: 'Error interno' }, { status: 500 })
```
A:
```typescript
return NextResponse.json({
  error: 'No se pudo guardar tu progreso. Intenta de nuevo.',
  code: 'PROGRESS_SAVE_FAILED'
}, { status: 500 })
```

### 5.3 Confirmaciones
- Agregar modal de confirmacion antes de eliminar graffiti
- Confirmar antes de salir de quiz sin terminar

### 5.4 Accesibilidad
- **Problema**: `userScalable: false` en viewport
- **Archivo**: `src/app/layout.tsx` linea 35
- **Solucion**: Permitir zoom para usuarios con baja vision

---

## 6. TESTING (No existe ninguno)

### Tests Prioritarios a Crear:

1. **Auth Flow**
   - Registro con email valido/invalido
   - Login con credenciales correctas/incorrectas
   - Reset de password flow completo

2. **Quiz System**
   - Calculo de score correcto
   - XP otorgado correctamente
   - Prevencion de re-intento inmediato

3. **Progress System**
   - XP se suma correctamente
   - Nivel sube al alcanzar threshold
   - Streak se mantiene/resetea correctamente

4. **Stripe Webhooks**
   - Subscription created handler
   - Subscription cancelled handler
   - Payment failed handler

### Herramientas Recomendadas:
- Jest + React Testing Library
- Playwright para E2E
- MSW para mock de APIs

---

## 7. DEVOPS

### 7.1 CI/CD (No existe)
Crear `.github/workflows/ci.yml`:
```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npm test
```

### 7.2 Monitoreo de Errores
- Integrar Sentry o LogRocket
- Configurar alertas para errores criticos

### 7.3 Analytics
- Implementar Posthog o Mixpanel para:
  - Tracking de progreso de usuarios
  - Funnel de conversion a premium
  - Engagement por rama

---

## 8. CHECKLIST PRE-LANZAMIENTO

### Seguridad
- [ ] Rate limiting implementado
- [ ] Inputs sanitizados
- [ ] Headers de seguridad configurados
- [ ] .env removido de git history
- [ ] Credenciales rotadas

### Features Core
- [ ] Todas las ramas con contenido completo
- [ ] Quiz funciona sin bugs
- [ ] Certificados se generan correctamente
- [ ] Graffiti wall estable

### Premium Features
- [ ] Stripe webhooks testeados
- [ ] Features de cada plan claros
- [ ] Placeholders para features "proximamente"

### Performance
- [ ] Indices de BD creados
- [ ] Imagenes optimizadas
- [ ] Lighthouse score > 90

### Legal
- [ ] Terminos de servicio
- [ ] Politica de privacidad
- [ ] Cookies consent (GDPR)

---

## 9. PRIORIDADES SUGERIDAS

### Esta Semana (Critico)
1. Fix bug de leaderboard (production branch)
2. Agregar limite de tamano a graffiti
3. No exponer respuestas de quiz
4. Rate limiting basico

### Proximas 2 Semanas
1. Indices de base de datos
2. Placeholders para Battle Arena/DJ Simulator
3. Tests para auth y quiz
4. CI/CD basico

### Proximo Mes
1. Compresion de imagenes
2. Sistema de notificaciones
3. Analytics integration
4. Mejoras de accesibilidad

---

## 10. ESTIMACION DE ESFUERZO

| Tarea | Complejidad | Tiempo Estimado |
|-------|-------------|-----------------|
| Bugs criticos | Baja | 2-4 horas |
| Rate limiting | Media | 4-6 horas |
| Tests basicos | Media | 8-12 horas |
| Battle Arena MVP | Alta | 20-40 horas |
| DJ Simulator MVP | Alta | 30-50 horas |
| CI/CD completo | Media | 4-8 horas |
| Optimizacion imagenes | Media | 6-10 horas |

---

*Documento generado el 25 de Febrero 2026*
*Proyecto: Hip Hop Knowledge Hub v0.1.0*
