# Guía de Implementación - Hip Hop Knowledge Hub

Esta guía te llevará paso a paso por todas las configuraciones necesarias para que el proyecto funcione correctamente en producción.

---

## Índice

1. [Resumen de Servicios Requeridos](#1-resumen-de-servicios-requeridos)
2. [Supabase (Base de Datos)](#2-supabase-base-de-datos)
3. [Google OAuth (Login con Google)](#3-google-oauth-login-con-google)
4. [Stripe (Pagos y Suscripciones)](#4-stripe-pagos-y-suscripciones)
5. [Resend (Emails Transaccionales)](#5-resend-emails-transaccionales)
6. [Vercel (Deployment)](#6-vercel-deployment)
7. [Variables de Entorno Completas](#7-variables-de-entorno-completas)
8. [Verificación Final](#8-verificación-final)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Resumen de Servicios Requeridos

| Servicio | Propósito | Costo | Obligatorio |
|----------|-----------|-------|-------------|
| **Supabase** | Base de datos PostgreSQL | Gratis (hasta 500MB) | ✅ Sí |
| **Google Cloud** | Login con Google | Gratis | ❌ Opcional |
| **Stripe** | Pagos y suscripciones | 2.9% + $0.30 por transacción | ❌ Opcional* |
| **Resend** | Emails transaccionales | Gratis (100/día) | ❌ Opcional* |
| **Vercel** | Hosting | Gratis (hobby) | ✅ Sí |

*Opcional pero recomendado para funcionalidad completa.

---

## 2. Supabase (Base de Datos)

### Paso 1: Crear cuenta y proyecto

1. Ve a [https://supabase.com](https://supabase.com)
2. Click en **Start your project** → **Sign up with GitHub** (o email)
3. Click en **New Project**
4. Configura:
   - **Name:** `hiphop-knowledge-hub`
   - **Database Password:** Genera una contraseña segura y GUÁRDALA
   - **Region:** Elige la más cercana a tus usuarios (ej: `South America (São Paulo)`)
5. Click **Create new project** (espera 2-3 minutos)

### Paso 2: Obtener URLs de conexión

1. En tu proyecto, ve a **Project Settings** (icono de engranaje)
2. Click en **Database** en el menú lateral
3. Baja a la sección **Connection string**
4. Necesitas DOS URLs:

**Transaction mode (para DATABASE_URL):**
```
postgresql://postgres.[TU-PROJECT-REF]:[TU-PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

**Session mode (para DIRECT_URL):**
```
postgresql://postgres.[TU-PROJECT-REF]:[TU-PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:5432/postgres
```

> ⚠️ **IMPORTANTE:** Reemplaza `[TU-PASSWORD]` con la contraseña que guardaste.

### Paso 3: Aplicar el schema

En tu terminal local:
```bash
# Asegúrate de tener las variables en .env
npx prisma db push

# Genera el cliente de Prisma
npx prisma generate
```

---

## 3. Google OAuth (Login con Google)

> 💡 **OPCIONAL:** Puedes omitir esto si solo quieres login con email/password.

### Paso 1: Crear proyecto en Google Cloud

1. Ve a [https://console.cloud.google.com](https://console.cloud.google.com)
2. Inicia sesión con tu cuenta de Google
3. Click en el selector de proyectos (arriba a la izquierda) → **New Project**
4. Nombre: `Hip Hop Knowledge Hub` → **Create**
5. Selecciona el proyecto creado

### Paso 2: Configurar pantalla de consentimiento OAuth

1. En el menú lateral: **APIs & Services** → **OAuth consent screen**
2. Selecciona **External** → **Create**
3. Completa:
   - **App name:** `Hip Hop Knowledge Hub`
   - **User support email:** Tu email
   - **Developer contact email:** Tu email
4. Click **Save and Continue**
5. En **Scopes:** Click **Add or Remove Scopes**
   - Selecciona: `email`, `profile`, `openid`
   - Click **Update** → **Save and Continue**
6. En **Test users:** Agrega tu email para pruebas → **Save and Continue**
7. Click **Back to Dashboard**

### Paso 3: Crear credenciales OAuth

1. Ve a **APIs & Services** → **Credentials**
2. Click **+ Create Credentials** → **OAuth client ID**
3. Configura:
   - **Application type:** Web application
   - **Name:** `Hip Hop Web Client`
   - **Authorized JavaScript origins:**
     ```
     http://localhost:3000
     https://tu-dominio.vercel.app
     ```
   - **Authorized redirect URIs:**
     ```
     http://localhost:3000/api/auth/callback/google
     https://tu-dominio.vercel.app/api/auth/callback/google
     ```
4. Click **Create**
5. **COPIA Y GUARDA:**
   - `Client ID` → `GOOGLE_CLIENT_ID`
   - `Client Secret` → `GOOGLE_CLIENT_SECRET`

### Paso 4: Publicar la app (para producción)

1. Ve a **OAuth consent screen**
2. Click **Publish App**
3. Confirma para salir del modo de prueba

---

## 4. Stripe (Pagos y Suscripciones)

### Paso 1: Crear cuenta en Stripe

1. Ve a [https://stripe.com](https://stripe.com)
2. Click **Start now** → Completa el registro
3. Verifica tu email

### Paso 2: Obtener API Keys

1. En el Dashboard de Stripe, asegúrate de estar en **Test mode** (switch arriba a la derecha)
2. Ve a **Developers** → **API keys**
3. Copia:
   - **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - **Secret key** (click "Reveal") → `STRIPE_SECRET_KEY`

### Paso 3: Crear productos y precios

1. Ve a **Products** → **+ Add product**
2. Crea los siguientes productos:

**Producto 1: Writer Plan**
- Name: `Writer Plan`
- Description: `Para estudiantes serios del Hip Hop`
- Click **Add product**
- En la sección de precios: **Add price**
  - Price: `$9.99`
  - Billing period: `Monthly`
  - Click **Add price**
- Copia el **Price ID** (empieza con `price_...`) → `STRIPE_WRITER_PRICE_ID`

**Producto 2: King Plan**
- Name: `King Plan`
- Description: `Domina todas las ramas del Hip Hop`
- Price: `$19.99` / Monthly
- Copia Price ID → `STRIPE_KING_PRICE_ID`

**Producto 3: Legend Plan**
- Name: `Legend Plan`
- Description: `El nivel más alto - para verdaderos maestros`
- Price: `$29.99` / Monthly
- Copia Price ID → `STRIPE_LEGEND_PRICE_ID`

### Paso 4: Configurar Webhook

1. Ve a **Developers** → **Webhooks**
2. Click **+ Add endpoint**
3. Configura:
   - **Endpoint URL:** `https://tu-dominio.vercel.app/api/stripe/webhook`
   - **Events to send:** Selecciona estos eventos:
     - `checkout.session.completed`
     - `customer.subscription.created`
     - `customer.subscription.updated`
     - `customer.subscription.deleted`
     - `invoice.payment_succeeded`
     - `invoice.payment_failed`
4. Click **Add endpoint**
5. En la página del endpoint, click **Reveal** en "Signing secret"
6. Copia → `STRIPE_WEBHOOK_SECRET`

### Paso 5: Configurar Customer Portal

1. Ve a **Settings** → **Billing** → **Customer portal**
2. Activa las opciones que quieras permitir:
   - ✅ Update payment methods
   - ✅ View invoice history
   - ✅ Cancel subscriptions
3. Click **Save**

### Paso 6: Para PRODUCCIÓN

1. Completa la verificación de tu cuenta en **Settings** → **Account details**
2. Agrega información bancaria para recibir pagos
3. Cambia a **Live mode** y repite los pasos 2-4 con las keys de producción

---

## 5. Resend (Emails Transaccionales)

### Paso 1: Crear cuenta

1. Ve a [https://resend.com](https://resend.com)
2. Click **Get Started** → Regístrate con GitHub o email
3. Verifica tu email

### Paso 2: Obtener API Key

1. En el Dashboard, ve a **API Keys**
2. Click **+ Create API Key**
   - Name: `hip-hop-production`
   - Permission: `Full access`
3. Click **Create**
4. **COPIA LA KEY INMEDIATAMENTE** (solo se muestra una vez)
   → `RESEND_API_KEY`

### Paso 3: Configurar dominio (Recomendado para producción)

> Sin dominio propio, los emails se envían desde `onboarding@resend.dev`

1. Ve a **Domains** → **+ Add Domain**
2. Ingresa tu dominio (ej: `hiphopknowledgehub.com`)
3. Agrega los registros DNS que te indican en tu proveedor de dominio:
   - Tipo: `TXT`
   - Tipo: `MX`
4. Click **Verify**
5. Una vez verificado, actualiza `EMAIL_FROM`:
   ```
   EMAIL_FROM="Hip Hop Knowledge Hub <noreply@tudominio.com>"
   ```

### Mientras no tengas dominio propio:

Usa el dominio de testing de Resend:
```
EMAIL_FROM="Hip Hop Knowledge Hub <onboarding@resend.dev>"
```

> ⚠️ Los emails de testing solo llegan a tu email de registro en Resend.

---

## 6. Vercel (Deployment)

### Paso 1: Conectar repositorio

1. Ve a [https://vercel.com](https://vercel.com)
2. Click **Add New** → **Project**
3. Importa tu repositorio de GitHub
4. Vercel detectará que es un proyecto Next.js

### Paso 2: Configurar variables de entorno

1. Antes de hacer deploy, ve a **Environment Variables**
2. Agrega TODAS las variables (ver sección 7)
3. Asegúrate de seleccionar **Production**, **Preview**, y **Development**

### Paso 3: Deploy

1. Click **Deploy**
2. Espera a que termine el build

### Paso 4: Configurar dominio (opcional)

1. Ve a **Settings** → **Domains**
2. Click **Add**
3. Ingresa tu dominio personalizado
4. Sigue las instrucciones para configurar DNS

---

## 7. Variables de Entorno Completas

Aquí está la lista completa de variables que necesitas configurar:

```env
# ═══════════════════════════════════════════════════════════════
# DATABASE (OBLIGATORIO)
# ═══════════════════════════════════════════════════════════════
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

# ═══════════════════════════════════════════════════════════════
# NEXTAUTH (OBLIGATORIO)
# ═══════════════════════════════════════════════════════════════
NEXTAUTH_URL="https://tu-app.vercel.app"
NEXTAUTH_SECRET="genera-con-openssl-rand-base64-32"

# Para generar NEXTAUTH_SECRET, ejecuta en terminal:
# openssl rand -base64 32

# ═══════════════════════════════════════════════════════════════
# APP URL (OBLIGATORIO)
# ═══════════════════════════════════════════════════════════════
NEXT_PUBLIC_BASE_URL="https://tu-app.vercel.app"

# ═══════════════════════════════════════════════════════════════
# GOOGLE OAUTH (OPCIONAL - para login con Google)
# ═══════════════════════════════════════════════════════════════
GOOGLE_CLIENT_ID="tu-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-tu-secret"

# ═══════════════════════════════════════════════════════════════
# STRIPE (OPCIONAL - para pagos)
# ═══════════════════════════════════════════════════════════════
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Price IDs de tus productos
STRIPE_WRITER_PRICE_ID="price_..."
STRIPE_KING_PRICE_ID="price_..."
STRIPE_LEGEND_PRICE_ID="price_..."

# ═══════════════════════════════════════════════════════════════
# RESEND (OPCIONAL - para emails)
# ═══════════════════════════════════════════════════════════════
RESEND_API_KEY="re_..."
EMAIL_FROM="Hip Hop Knowledge Hub <noreply@tudominio.com>"
```

---

## 8. Verificación Final

### Checklist de funcionamiento

Después de configurar todo, verifica cada funcionalidad:

- [ ] **Base de datos:** La app carga sin errores
- [ ] **Registro:** Puedes crear una cuenta nueva
- [ ] **Login email:** Puedes iniciar sesión con email/password
- [ ] **Login Google:** Aparece el botón y funciona (si configuraste)
- [ ] **Verificación email:** Llega el email de verificación (si configuraste Resend)
- [ ] **Pricing:** La página de precios carga correctamente
- [ ] **Checkout Stripe:** Puedes iniciar el proceso de pago (usa tarjeta de prueba)
- [ ] **Webhook Stripe:** Los eventos se procesan correctamente
- [ ] **PWA:** La app se puede instalar en móvil

### Tarjetas de prueba de Stripe

Para probar pagos en modo test:

| Escenario | Número de tarjeta |
|-----------|-------------------|
| Pago exitoso | `4242 4242 4242 4242` |
| Pago rechazado | `4000 0000 0000 0002` |
| Requiere autenticación | `4000 0025 0000 3155` |

- Fecha: Cualquier fecha futura
- CVC: Cualquier 3 dígitos
- ZIP: Cualquier 5 dígitos

---

## 9. Troubleshooting

### Error: "Cannot connect to database"

```
Causa: Las URLs de Supabase están mal configuradas
Solución:
1. Verifica que el password no tenga caracteres especiales sin escapar
2. Asegúrate de usar el puerto 6543 para DATABASE_URL
3. Asegúrate de usar el puerto 5432 para DIRECT_URL
```

### Error: "NEXTAUTH_SECRET is not set"

```
Causa: Falta la variable NEXTAUTH_SECRET
Solución: Genera un secret con:
openssl rand -base64 32
```

### Error: "Google OAuth - redirect_uri_mismatch"

```
Causa: La URL de callback no coincide
Solución:
1. Ve a Google Cloud Console → Credentials
2. Agrega la URL exacta: https://tu-app.vercel.app/api/auth/callback/google
```

### Error: "Stripe webhook signature verification failed"

```
Causa: El STRIPE_WEBHOOK_SECRET es incorrecto
Solución:
1. Ve a Stripe Dashboard → Webhooks
2. Click en tu endpoint
3. Copia el "Signing secret" actualizado
```

### Los emails no llegan

```
Causa: Configuración de Resend incompleta
Solución:
1. Verifica que RESEND_API_KEY sea válido
2. Sin dominio propio, solo recibes emails en tu email de registro
3. Verifica la sección de logs en Resend Dashboard
```

### La PWA no se instala

```
Causa: El manifest.json o service worker tienen errores
Solución:
1. Abre DevTools → Application → Manifest
2. Verifica que no haya errores
3. El sitio DEBE estar en HTTPS
```

---

## Resumen de Cuentas Necesarias

1. **Supabase** - [supabase.com](https://supabase.com) - Base de datos
2. **Google Cloud** - [console.cloud.google.com](https://console.cloud.google.com) - OAuth (opcional)
3. **Stripe** - [stripe.com](https://stripe.com) - Pagos (opcional)
4. **Resend** - [resend.com](https://resend.com) - Emails (opcional)
5. **Vercel** - [vercel.com](https://vercel.com) - Hosting
6. **GitHub** - Para conectar con Vercel

---

## Contacto y Soporte

Si tienes problemas con la implementación:
1. Revisa los logs en Vercel Dashboard → Deployments → tu-deploy → Functions
2. Revisa la consola del navegador (F12)
3. Verifica que todas las variables de entorno estén correctas

---

*Guía creada para Hip Hop Knowledge Hub - Febrero 2026*
