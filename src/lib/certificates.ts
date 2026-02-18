// Generador de Certificados - Escuela Superior de Cultura Hip Hop
import type { Certificate, RankLevel } from '@/types'

// Colores por nivel
export const LEVEL_COLORS: Record<RankLevel, { primary: string; secondary: string }> = {
  Toy: { primary: '#6B7280', secondary: '#4B5563' },
  Writer: { primary: '#3B82F6', secondary: '#2563EB' },
  King: { primary: '#d4a853', secondary: '#b8923f' },
  Legend: { primary: '#A855F7', secondary: '#9333EA' }
}

// Generar URL de verificacion
export function getCertificateVerificationUrl(code: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
  return `${baseUrl}/certificate/${code}`
}

// Generar texto descriptivo del certificado
export function getCertificateDescription(certificate: Certificate): string {
  return `Certificado de nivel ${certificate.level} en ${certificate.branchTitle} otorgado a ${certificate.userName} por la Escuela Superior de Cultura Hip Hop.`
}

// Verificar requisitos para certificado
export function canEarnCertificate(
  level: RankLevel,
  completedLessons: string[],
  requiredLessons: string[],
  quizPassed: boolean
): { canEarn: boolean; missingLessons: string[]; needsQuiz: boolean } {
  if (level === 'Toy') {
    return { canEarn: false, missingLessons: [], needsQuiz: false }
  }

  const missingLessons = requiredLessons.filter(
    lessonId => !completedLessons.includes(lessonId)
  )

  return {
    canEarn: missingLessons.length === 0 && quizPassed,
    missingLessons,
    needsQuiz: !quizPassed
  }
}

// Generar SVG del certificado (para descarga/compartir)
export function generateCertificateSVG(certificate: Certificate): string {
  const colors = LEVEL_COLORS[certificate.level as RankLevel] || LEVEL_COLORS.Toy
  const date = new Date(certificate.issuedAt).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:1" />
        </linearGradient>
        <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="2" fill="white" opacity="0.1"/>
        </pattern>
      </defs>

      <!-- Background -->
      <rect width="800" height="600" fill="url(#bg)"/>
      <rect width="800" height="600" fill="url(#pattern)"/>

      <!-- Border -->
      <rect x="20" y="20" width="760" height="560" rx="20" fill="none" stroke="white" stroke-width="2" opacity="0.3"/>
      <rect x="30" y="30" width="740" height="540" rx="15" fill="none" stroke="white" stroke-width="1" opacity="0.2"/>

      <!-- Header -->
      <text x="400" y="80" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="white" opacity="0.7">
        ESCUELA SUPERIOR DE CULTURA HIP HOP
      </text>

      <text x="400" y="130" text-anchor="middle" font-family="Georgia, serif" font-size="36" fill="white" font-weight="bold">
        CERTIFICADO
      </text>

      <!-- Content box -->
      <rect x="80" y="170" width="640" height="320" rx="10" fill="black" opacity="0.2"/>

      <text x="400" y="220" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white" opacity="0.7">
        Se certifica que
      </text>

      <text x="400" y="270" text-anchor="middle" font-family="Georgia, serif" font-size="32" fill="white" font-weight="bold">
        ${certificate.userName}
      </text>

      <text x="400" y="320" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white" opacity="0.7">
        ha completado exitosamente el nivel
      </text>

      <text x="400" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="white" font-weight="bold">
        ${certificate.level}
      </text>

      <text x="400" y="410" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="white" opacity="0.7">
        en la rama de
      </text>

      <text x="400" y="450" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="white">
        ${certificate.branchTitle}
      </text>

      <!-- Footer -->
      <text x="400" y="530" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="white" opacity="0.6">
        Emitido el ${date}
      </text>

      <text x="400" y="555" text-anchor="middle" font-family="monospace" font-size="10" fill="white" opacity="0.5">
        Codigo: ${certificate.verificationCode}
      </text>
    </svg>
  `.trim()
}

// Convertir SVG a Data URL para descarga
export function certificateToDataUrl(certificate: Certificate): string {
  const svg = generateCertificateSVG(certificate)
  const encoded = encodeURIComponent(svg)
  return `data:image/svg+xml,${encoded}`
}
