# Underground.co — Tienda hip-hop (Next.js + Stripe + Printful)

MVP funcional: catálogo, carrito, pago con Stripe Checkout y creación
automática del pedido de producción/envío en Printful vía webhook.

## Arrancar en local

```bash
npm install
cp .env.example .env.local   # y rellena las claves, ver abajo
npm run dev
```

## 1. Configurar Stripe

1. Crea cuenta en [stripe.com](https://stripe.com) (modo test para empezar).
2. Copia la **clave secreta** (`sk_test_...`) y la **publicable** (`pk_test_...`)
   desde el Dashboard → Developers → API keys a tu `.env.local`.
3. Para probar el webhook en local, instala el [Stripe CLI](https://docs.stripe.com/stripe-cli)
   y ejecuta:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
   Te dará un `whsec_...` — ponlo en `STRIPE_WEBHOOK_SECRET`.
4. En producción, crea el endpoint de webhook en el Dashboard de Stripe
   apuntando a `https://tu-dominio.com/api/webhooks/stripe`, evento
   `checkout.session.completed`.

## 2. Configurar Printful

1. Crea cuenta en [printful.com](https://www.printful.com) y una tienda
   "manual/API" (no uses la integración nativa de Shopify/etc.).
2. Sube tus diseños y crea los productos (sync products) en el panel de
   Printful — ahí generan un `sync_variant_id` numérico por cada
   talla/color.
3. Genera un token en Settings → API y ponlo en `PRINTFUL_API_KEY`. El
   `PRINTFUL_STORE_ID` sale del Dashboard (Stores).
4. **Importante**: en [`src/lib/products.ts`](src/lib/products.ts) los
   productos son placeholders sin `printfulSyncVariantId`. Cuando tengas
   los IDs reales de Printful, añádelos a cada variante en ese archivo
   (o sustituye el catálogo por una llamada a la
   [Sync Products API](https://developers.printful.com/docs/#tag/Sync-API/operation/getSyncProducts)
   de Printful). Hasta entonces, el webhook detecta el pedido pero no lo
   manda a producción automáticamente (queda logueado como "fulfillment
   manual necesario" en los logs del servidor).

## 3. Desplegar

Recomendado: [Vercel](https://vercel.com) (mismo equipo que Next.js, deploy
gratis para este volumen). Añade las variables de entorno del `.env.example`
en el proyecto de Vercel y conecta el webhook de Stripe a la URL de
producción.

## Estructura

- `src/lib/products.ts` — catálogo (mover a Printful API cuando esté listo)
- `src/lib/cart-store.ts` — estado del carrito (zustand + localStorage)
- `src/app/api/checkout/route.ts` — crea la Stripe Checkout Session
- `src/app/api/webhooks/stripe/route.ts` — al confirmarse el pago, crea el
  pedido en Printful
