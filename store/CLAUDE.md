@AGENTS.md

# Tienda hip hop (Underground.co / boombapstore)

## Objetivo
Tienda online de ropa hip hop con impresión bajo demanda: catálogo, carrito, pago con Stripe Checkout y pedido automático a Printful por webhook.

## Stack
Next.js 16 (App Router), TypeScript, Stripe, Printful. Configuración y claves: ver README.md (`.env.local`, nunca leerlo ni subirlo).

## Comandos
- `npm run dev`
- `stripe listen --forward-to localhost:3000/api/webhooks/stripe` para probar el webhook en local.

## Dónde está cada cosa
- Pago: `src/app/api/checkout/route.ts` · Webhook Stripe → Printful: `src/app/api/webhooks/stripe/route.ts`
- Productos: `src/lib/products.ts` · Carrito: `src/lib/cart-store.ts`

## Material relacionado (fuera de esta carpeta)
- Plan financiero, proveedores y resumen ejecutivo: `Desktop/04_negocios/boombapstore/`
- Primer intento "boombapstore", con un escaparate más trabajado (header, footer, categorías y fichas) que se puede reutilizar: `Desktop/06_archivo/2026-12-01_boombapstore-web/web/boombapstore/src/`

## Estado
MVP funcional sin diseño final. Vive en `store/` del repo `hiphop-knowledge-hub`; ejecuta los comandos desde esta carpeta. Siguiente paso: llevar el diseño de boombapstore a este código.
