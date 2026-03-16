import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { calculateRank, getBranchSpecificTitle } from '@/types/ranks'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ code: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params
  const cert = await prisma.certificate.findUnique({ where: { code } })
  if (!cert) return { title: 'Certificado no encontrado' }
  return {
    title: `Certificado ${cert.branchName} — ${cert.userName}`,
    description: `${cert.userName} ha completado el nivel ${cert.level} en ${cert.branchName} en Hip Hop for Life.`
  }
}

const BRANCH_EMOJIS: Record<string, string> = {
  mcing: '🎤',
  djing: '🎧',
  breaking: '💃',
  graffiti: '🎨',
  knowledge: '📚',
  production: '🎹'
}

export default async function CertificatePage({ params }: Props) {
  const { code } = await params
  const cert = await prisma.certificate.findUnique({ where: { code } })

  if (!cert) notFound()

  const rank = calculateRank(cert.totalPoints)
  const levelTitle = getBranchSpecificTitle(cert.level as 'Toy' | 'Writer' | 'King' | 'Legend', cert.branchId)
  const emoji = BRANCH_EMOJIS[cert.branchId] ?? '🏆'
  const issuedDate = new Date(cert.issuedAt).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="w-full max-w-2xl">
        {/* Label */}
        <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.2em] text-center mb-12">
          Certificado de Completacion
        </p>

        {/* Certificate card */}
        <div className="border border-[var(--border-default)] p-10 sm:p-14 text-center space-y-8 relative">
          {/* Corner accents */}
          <span className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[var(--accent)]" />
          <span className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[var(--accent)]" />
          <span className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[var(--accent)]" />
          <span className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[var(--accent)]" />

          {/* Branch emoji */}
          <div className="text-6xl">{emoji}</div>

          {/* Presents */}
          <div>
            <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em] mb-4">
              Hip Hop for Life certifica que
            </p>
            <h1 className="text-3xl sm:text-4xl font-extralight text-[var(--content-primary)] tracking-tight">
              {cert.userName}
            </h1>
          </div>

          {/* Achievement */}
          <div className="space-y-2">
            <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.15em]">
              ha alcanzado el nivel
            </p>
            <p className="text-5xl sm:text-6xl font-extralight text-[var(--accent)] tracking-tight italic">
              {levelTitle}
            </p>
            <p className="text-[var(--content-secondary)] font-light">
              en la rama de <span className="text-[var(--content-primary)]">{cert.branchName}</span>
            </p>
          </div>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-8 py-6 border-t border-b border-[var(--border-subtle)]">
            <div>
              <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-1">Rango</p>
              <p className="text-lg font-light text-[var(--content-primary)]">
                {rank.badge} {rank.title}
              </p>
            </div>
            <div className="w-px h-8 bg-[var(--border-subtle)]" />
            <div>
              <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-1">XP en rama</p>
              <p className="text-lg font-light text-[var(--content-primary)]">{cert.totalPoints}</p>
            </div>
            <div className="w-px h-8 bg-[var(--border-subtle)]" />
            <div>
              <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-1">Emitido</p>
              <p className="text-lg font-light text-[var(--content-primary)]">{issuedDate}</p>
            </div>
          </div>

          {/* Verification code */}
          <div>
            <p className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.1em] mb-1">
              Codigo de verificacion
            </p>
            <p className="font-mono text-[var(--content-secondary)] tracking-widest text-sm">{cert.code}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-8 text-[11px] text-[var(--content-muted)]">
          <span className="uppercase tracking-[0.1em]">Certificado autentico</span>
          <Link
            href="/"
            className="uppercase tracking-[0.1em] hover:text-[var(--content-primary)] transition-colors duration-300"
          >
            Hip Hop for Life
          </Link>
        </div>
      </div>
    </main>
  )
}
