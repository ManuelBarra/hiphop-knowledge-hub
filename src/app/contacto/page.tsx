'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Mail, MapPin, Instagram } from 'lucide-react'
import { jomorEase } from '@/lib/motion'

export default function ContactoPage() {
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
            Contacto
          </motion.h1>
          <p className="text-sm text-[var(--content-muted)] font-light mt-2">
            ¿Tienes preguntas, sugerencias o quieres colaborar? Escríbenos.
          </p>
        </div>
      </section>

      {/* Content */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: jomorEase, delay: 0.15 }}
        className="px-6 lg:px-12 py-16"
      >
        <div className="max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-light text-[var(--content-primary)] mb-4 tracking-tight">
                  Hablemos
                </h2>
                <p className="text-sm text-[var(--content-secondary)] font-light leading-relaxed">
                  Hip Hop for Life es una plataforma educativa construida con amor por la cultura.
                  Si quieres reportar un bug, sugerir una mejora o simplemente saludar, estamos aquí.
                </p>
              </div>

              <div className="space-y-5">
                <ContactItem
                  icon={<Mail className="w-4 h-4" />}
                  label="Email"
                  value="hola@hiphopforlife.com"
                  href="mailto:hola@hiphopforlife.com"
                />
                <ContactItem
                  icon={<Instagram className="w-4 h-4" />}
                  label="Instagram"
                  value="@hiphopforlife"
                  href="https://instagram.com/hiphopforlife"
                />
                <ContactItem
                  icon={<MapPin className="w-4 h-4" />}
                  label="Ubicación"
                  value="Desde el Bronx hasta tu barrio"
                />
              </div>
            </div>

            {/* Response time */}
            <div className="space-y-8">
              <div className="border border-[var(--border-subtle)] rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-medium text-[var(--content-primary)]">
                  Tiempo de respuesta
                </h3>
                <p className="text-sm text-[var(--content-secondary)] font-light">
                  Intentamos responder en un plazo de <strong className="text-[var(--content-primary)]">24-48 horas</strong>.
                  Para asuntos urgentes (bugs críticos, seguridad), incluye &quot;[URGENTE]&quot; en el asunto.
                </p>
              </div>

              <div className="border border-[var(--border-subtle)] rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-medium text-[var(--content-primary)]">
                  Colaboraciones
                </h3>
                <p className="text-sm text-[var(--content-secondary)] font-light">
                  Si eres un MC, DJ, B-boy/B-girl, writer o productor y quieres unirte como artista en{' '}
                  <Link href="/hiphop-heads" className="text-[var(--accent)] hover:underline">Hip Hop Heads</Link>,
                  contáctanos con tu portfolio o enlaces a tu trabajo.
                </p>
              </div>

              <div className="border border-[var(--border-subtle)] rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-medium text-[var(--content-primary)]">
                  Derechos de privacidad
                </h3>
                <p className="text-sm text-[var(--content-secondary)] font-light">
                  Para ejercer tus derechos RGPD (acceso, rectificación, supresión, portabilidad),
                  envíanos un email con el asunto &quot;Derechos RGPD&quot; e incluye tu dirección de correo registrada.
                </p>
                <Link
                  href="/privacidad"
                  className="inline-block text-xs text-[var(--accent)] hover:underline"
                >
                  Ver Política de Privacidad →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}) {
  const content = (
    <div className="flex items-start gap-3 group">
      <div className="text-[var(--content-muted)] mt-0.5 group-hover:text-[var(--accent)] transition-colors">
        {icon}
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-[0.1em] text-[var(--content-muted)] mb-0.5">{label}</p>
        <p className="text-sm text-[var(--content-primary)] font-light group-hover:text-[var(--accent)] transition-colors">
          {value}
        </p>
      </div>
    </div>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return content
}
