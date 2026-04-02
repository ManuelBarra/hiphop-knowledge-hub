'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { jomorEase } from '@/lib/motion'

export default function PrivacidadPage() {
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
            Política de Privacidad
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

          <Block title="1. Responsable del Tratamiento">
            <p>Hip Hop for Life es responsable del tratamiento de los datos personales recogidos a través de esta plataforma.</p>
            <p>Para cualquier consulta relacionada con privacidad, puedes contactarnos a través de nuestra <Link href="/contacto" className="text-[var(--accent)] hover:underline">página de contacto</Link>.</p>
          </Block>

          <Block title="2. Datos que Recogemos">
            <p>Recogemos los siguientes tipos de datos:</p>

            <h3 className="text-sm font-medium text-[var(--content-primary)] mt-4 mb-2">Datos de cuenta</h3>
            <ul>
              <li>Nombre o pseudónimo</li>
              <li>Dirección de correo electrónico</li>
              <li>Contraseña (almacenada de forma encriptada con bcrypt)</li>
              <li>Imagen de perfil (si usas Google OAuth)</li>
            </ul>

            <h3 className="text-sm font-medium text-[var(--content-primary)] mt-4 mb-2">Datos de uso</h3>
            <ul>
              <li>Progreso en lecciones, ejercicios y quizzes</li>
              <li>Puntos de experiencia (XP) y streaks</li>
              <li>Piezas de graffiti creadas</li>
              <li>Comentarios y likes</li>
              <li>Sesiones de freestyle</li>
            </ul>

            <h3 className="text-sm font-medium text-[var(--content-primary)] mt-4 mb-2">Datos de pago</h3>
            <ul>
              <li>Los pagos son procesados por <strong>Stripe</strong>. No almacenamos datos de tarjetas de crédito. Stripe puede almacenar tu ID de cliente para gestionar la suscripción.</li>
            </ul>
          </Block>

          <Block title="3. Finalidad del Tratamiento">
            <p>Utilizamos tus datos para:</p>
            <ul>
              <li>Gestionar tu cuenta y autenticación</li>
              <li>Personalizar tu experiencia educativa</li>
              <li>Mantener tu progreso y sistema de gamificación</li>
              <li>Procesar pagos de suscripción premium</li>
              <li>Enviar correos transaccionales (verificación, reset de contraseña)</li>
              <li>Mejorar la plataforma y corregir errores</li>
            </ul>
            <p><strong>No vendemos ni compartimos tus datos personales con terceros para fines publicitarios.</strong></p>
          </Block>

          <Block title="4. Servicios de Terceros">
            <p>Utilizamos los siguientes servicios externos que pueden procesar tus datos:</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm mt-2">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="text-left py-2 pr-4 font-medium text-[var(--content-primary)]">Servicio</th>
                    <th className="text-left py-2 pr-4 font-medium text-[var(--content-primary)]">Propósito</th>
                    <th className="text-left py-2 font-medium text-[var(--content-primary)]">Datos</th>
                  </tr>
                </thead>
                <tbody className="text-[var(--content-secondary)]">
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="py-2 pr-4">Supabase</td>
                    <td className="py-2 pr-4">Base de datos</td>
                    <td className="py-2">Todos los datos de cuenta y progreso</td>
                  </tr>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="py-2 pr-4">Stripe</td>
                    <td className="py-2 pr-4">Pagos</td>
                    <td className="py-2">Email, ID de cliente, datos de pago</td>
                  </tr>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="py-2 pr-4">Google</td>
                    <td className="py-2 pr-4">OAuth (login)</td>
                    <td className="py-2">Nombre, email, foto de perfil</td>
                  </tr>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <td className="py-2 pr-4">Resend</td>
                    <td className="py-2 pr-4">Emails</td>
                    <td className="py-2">Dirección de correo</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Vercel</td>
                    <td className="py-2 pr-4">Hosting</td>
                    <td className="py-2">Logs de acceso, IP</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Block>

          <Block title="5. Cookies">
            <p>Utilizamos las siguientes cookies:</p>
            <ul>
              <li><strong>Cookies esenciales:</strong> Sesión de autenticación (NextAuth), preferencia de tema (claro/oscuro). Necesarias para el funcionamiento de la plataforma.</li>
              <li><strong>Cookies funcionales:</strong> Preferencias del usuario (idioma, configuración). Mejoran la experiencia pero no son estrictamente necesarias.</li>
            </ul>
            <p>Actualmente <strong>no utilizamos cookies de analítica ni de marketing</strong>.</p>
          </Block>

          <Block title="6. Retención de Datos">
            <p>Conservamos tus datos mientras mantengas una cuenta activa en la plataforma. Si solicitas la eliminación de tu cuenta, eliminaremos tus datos personales en un plazo máximo de 30 días.</p>
            <p>Algunos datos anonimizados (estadísticas agregadas) pueden conservarse con fines de mejora del servicio.</p>
          </Block>

          <Block title="7. Tus Derechos (RGPD/LOPD)">
            <p>Como usuario, tienes derecho a:</p>
            <ul>
              <li><strong>Acceso:</strong> Solicitar una copia de todos tus datos personales</li>
              <li><strong>Rectificación:</strong> Corregir datos inexactos o incompletos</li>
              <li><strong>Supresión:</strong> Solicitar la eliminación de tu cuenta y datos (&quot;derecho al olvido&quot;)</li>
              <li><strong>Portabilidad:</strong> Recibir tus datos en un formato estructurado</li>
              <li><strong>Oposición:</strong> Oponerte al tratamiento de tus datos en ciertos casos</li>
              <li><strong>Limitación:</strong> Solicitar la limitación del tratamiento</li>
            </ul>
            <p>Para ejercer cualquiera de estos derechos, contáctanos a través de nuestra <Link href="/contacto" className="text-[var(--accent)] hover:underline">página de contacto</Link>.</p>
          </Block>

          <Block title="8. Seguridad">
            <p>Implementamos medidas de seguridad incluyendo:</p>
            <ul>
              <li>Encriptación de contraseñas con bcrypt</li>
              <li>HTTPS obligatorio (HSTS)</li>
              <li>Tokens JWT para sesiones</li>
              <li>Rate limiting para prevenir abuso</li>
              <li>Content Security Policy (CSP)</li>
              <li>Sanitización de inputs de usuario</li>
            </ul>
          </Block>

          <Block title="9. Menores de Edad">
            <p>Hip Hop for Life está dirigido a un público general. Si eres menor de 16 años, necesitas el consentimiento de un tutor legal para utilizar la plataforma.</p>
          </Block>

          <Block title="10. Cambios en esta Política">
            <p>Nos reservamos el derecho de actualizar esta política. Los cambios significativos serán comunicados a los usuarios registrados por correo electrónico.</p>
          </Block>

          <div className="pt-8 border-t border-[var(--border-subtle)]">
            <p className="text-xs text-[var(--content-muted)] font-light">
              Para cualquier consulta sobre privacidad, contáctanos en{' '}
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
