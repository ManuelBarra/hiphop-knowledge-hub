'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { jomorEase } from '@/lib/motion'

export default function TerminosPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="px-6 lg:px-12 pt-12 pb-8 border-b border-[var(--border-subtle)]">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors mb-6"
          >
            <ArrowLeft className="w-3 h-3" />
            Inicio
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: jomorEase }}
            className="text-[clamp(1.5rem,4vw,2.5rem)] font-extralight text-[var(--content-primary)] tracking-tight"
          >
            Términos de Servicio
          </motion.h1>
          <p className="text-sm text-[var(--content-muted)] font-light mt-2">
            Última actualización: Abril 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: jomorEase, delay: 0.15 }}
        className="px-6 lg:px-12 py-12"
      >
        <div className="max-w-3xl mx-auto space-y-10">

          <Block title="1. Aceptación de los Términos">
            <p>Al acceder y utilizar Hip Hop for Life (&quot;la Plataforma&quot;), aceptas quedar vinculado por estos Términos de Servicio. Si no estás de acuerdo con alguno de estos términos, no utilices la Plataforma.</p>
          </Block>

          <Block title="2. Descripción del Servicio">
            <p>Hip Hop for Life es una plataforma educativa dedicada a la enseñanza y difusión de la cultura Hip Hop en sus diversas disciplinas: MCing, DJing, Breaking, Graffiti, Conocimiento y Producción Musical.</p>
            <p>El servicio incluye contenido educativo, quizzes, herramientas interactivas, un muro de graffiti digital y funcionalidades sociales.</p>
          </Block>

          <Block title="3. Cuentas de Usuario">
            <p>Para acceder a ciertas funcionalidades debes crear una cuenta. Al hacerlo te comprometes a:</p>
            <ul>
              <li>Proporcionar información veraz y actualizada</li>
              <li>Mantener la seguridad de tu contraseña</li>
              <li>Notificarnos inmediatamente cualquier uso no autorizado</li>
              <li>No crear múltiples cuentas para abusar del sistema de puntos o beneficios</li>
            </ul>
            <p>Nos reservamos el derecho de suspender o eliminar cuentas que violen estos términos.</p>
          </Block>

          <Block title="4. Contenido de Usuario">
            <p>Al publicar contenido en la Plataforma (graffiti digital, comentarios, perfiles de artista), otorgas a Hip Hop for Life una licencia no exclusiva, mundial y libre de regalías para mostrar dicho contenido dentro de la Plataforma.</p>
            <p>Te comprometes a no publicar contenido que sea:</p>
            <ul>
              <li>Ilegal, difamatorio u ofensivo</li>
              <li>Que infrinja derechos de propiedad intelectual de terceros</li>
              <li>Spam, publicidad no autorizada o malware</li>
              <li>Contenido sexualmente explícito o violento</li>
            </ul>
          </Block>

          <Block title="5. Suscripción Premium">
            <p>Hip Hop for Life ofrece una suscripción premium anual que desbloquea contenido avanzado (niveles King y Legend). Los términos de la suscripción son:</p>
            <ul>
              <li>El precio es de €10/año con renovación automática</li>
              <li>Puedes cancelar en cualquier momento desde tu perfil o a través de Stripe</li>
              <li>Al cancelar, mantienes el acceso hasta el final del periodo pagado</li>
              <li>No se ofrecen reembolsos parciales por mes no utilizado</li>
            </ul>
            <p>Los pagos son procesados de forma segura a través de Stripe. Hip Hop for Life no almacena datos de tarjetas de crédito.</p>
          </Block>

          <Block title="6. Sistema de Puntos (XP)">
            <p>La Plataforma utiliza un sistema de gamificación basado en puntos de experiencia (XP). Los puntos se otorgan por completar lecciones, ejercicios y quizzes. Este sistema es interno, no tiene valor monetario y no puede ser canjeado.</p>
            <p>Cualquier intento de manipular el sistema de XP (farmeo automático, explotación de bugs, múltiples cuentas) resultará en la suspensión de la cuenta.</p>
          </Block>

          <Block title="7. Propiedad Intelectual">
            <p>Todo el contenido educativo, diseño, código y materiales de Hip Hop for Life son propiedad de sus creadores y están protegidos por leyes de propiedad intelectual.</p>
            <p>No está permitido copiar, distribuir o utilizar comercialmente el contenido de la Plataforma sin autorización expresa.</p>
          </Block>

          <Block title="8. Limitación de Responsabilidad">
            <p>Hip Hop for Life se proporciona &quot;tal cual&quot; sin garantías de ningún tipo. No nos hacemos responsables de:</p>
            <ul>
              <li>Interrupciones temporales del servicio</li>
              <li>Pérdida de datos o progreso del usuario</li>
              <li>Contenido publicado por otros usuarios</li>
              <li>Daños derivados del uso de la Plataforma</li>
            </ul>
          </Block>

          <Block title="9. Modificaciones">
            <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios significativos serán notificados a los usuarios registrados por email. El uso continuado de la Plataforma tras la modificación implica la aceptación de los nuevos términos.</p>
          </Block>

          <Block title="10. Legislación Aplicable">
            <p>Estos términos se rigen por la legislación vigente. Cualquier disputa será resuelta ante los tribunales competentes.</p>
          </Block>

          <div className="pt-8 border-t border-[var(--border-subtle)]">
            <p className="text-xs text-[var(--content-muted)] font-light">
              Si tienes preguntas sobre estos términos, contáctanos en{' '}
              <Link href="/contacto" className="text-[var(--accent)] hover:underline">
                nuestra página de contacto
              </Link>.
            </p>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-light text-[var(--content-primary)] mb-3 tracking-tight">{title}</h2>
      <div className="space-y-3 text-sm text-[var(--content-secondary)] font-light leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_li]:text-[var(--content-secondary)]">
        {children}
      </div>
    </div>
  )
}
