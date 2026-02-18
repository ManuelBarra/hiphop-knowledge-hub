import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Award, CheckCircle, Calendar, Shield, ArrowLeft } from 'lucide-react'
import { prisma } from '@/lib/prisma'

interface CertificatePageProps {
  params: { code: string }
}

async function getCertificate(code: string) {
  try {
    const certificate = await prisma.certificate.findUnique({
      where: { verificationCode: code }
    })
    return certificate
  } catch {
    return null
  }
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const certificate = await getCertificate(params.code)

  if (!certificate) {
    notFound()
  }

  const levelColors: Record<string, string> = {
    Toy: 'border-[var(--content-muted)]',
    Writer: 'border-[var(--element-djing)]',
    King: 'border-[var(--accent)]',
    Legend: 'border-[var(--element-breaking)]'
  }

  const levelEmojis: Record<string, string> = {
    Toy: '🔰',
    Writer: '🔥',
    King: '👑',
    Legend: '💎'
  }

  const borderClass = levelColors[certificate.level] || 'border-[var(--border-subtle)]'
  const emoji = levelEmojis[certificate.level] || '📜'

  const formattedDate = new Date(certificate.issuedAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen bg-[var(--surface-base)] text-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        {/* Verification badge */}
        <div className="flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 bg-[var(--feedback-success)]/10 border border-[var(--feedback-success)]/20 rounded-full">
            <Shield className="w-5 h-5 text-[var(--feedback-success)]" />
            <span className="text-[var(--feedback-success)] font-medium text-sm">Certificado Verificado</span>
          </div>
        </div>

        {/* Certificate */}
        <div className={`relative border-2 ${borderClass} rounded-lg overflow-hidden`}>
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-10">
              <div className="text-6xl mb-4">{emoji}</div>
              <p className="text-xs text-[var(--content-muted)] uppercase tracking-widest mb-3">
                Escuela Superior de Cultura Hip Hop
              </p>
              <h1 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
                Certificado
              </h1>
            </div>

            {/* Content */}
            <div className="glass rounded-lg p-6 md:p-8 text-center space-y-8">
              <div>
                <p className="text-[var(--content-muted)] text-xs uppercase tracking-widest mb-2">
                  Se certifica que
                </p>
                <p className="text-3xl md:text-4xl font-semibold text-white">
                  {certificate.userName}
                </p>
              </div>

              <div>
                <p className="text-[var(--content-muted)] text-xs uppercase tracking-widest mb-2">
                  Ha completado exitosamente el nivel
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Award className="w-8 h-8 text-[var(--accent)]" />
                  <span className="text-2xl md:text-3xl font-semibold text-[var(--accent)]">
                    {certificate.level}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[var(--content-muted)] text-xs uppercase tracking-widest mb-2">
                  En la rama de
                </p>
                <p className="text-xl md:text-2xl font-medium text-white">
                  {certificate.branchTitle}
                </p>
              </div>

              {/* Date */}
              <div className="flex items-center justify-center gap-2 text-[var(--content-muted)]">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Emitido el {formattedDate}</span>
              </div>

              {/* Verification code */}
              <div className="pt-6 border-t border-[var(--border-subtle)]">
                <p className="text-xs text-[var(--content-muted)] uppercase tracking-widest mb-1">
                  Codigo de verificacion
                </p>
                <p className="font-mono text-sm text-[var(--content-secondary)]">
                  {certificate.verificationCode}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center gap-2 text-[var(--content-muted)]">
                <CheckCircle className="w-5 h-5 text-[var(--feedback-success)]" />
                <span className="text-sm">
                  Este certificado es autentico y verificable
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 text-center text-[var(--content-muted)] text-sm">
          <p>
            Los certificados de la Escuela Superior de Cultura Hip Hop acreditan
            el dominio de los conocimientos y habilidades correspondientes a cada nivel.
          </p>
        </div>
      </div>
    </div>
  )
}

// Metadata
export async function generateMetadata({ params }: CertificatePageProps) {
  const certificate = await getCertificate(params.code)

  if (!certificate) {
    return {
      title: 'Certificado no encontrado'
    }
  }

  return {
    title: `Certificado ${certificate.level} - ${certificate.branchTitle} | ${certificate.userName}`,
    description: `Certificado de ${certificate.userName} por completar el nivel ${certificate.level} en ${certificate.branchTitle} de la Escuela Superior de Cultura Hip Hop.`
  }
}
