import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import CertificateDisplay from './CertificateDisplay'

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

  return (
    <CertificateDisplay
      certificate={{
        userName: certificate.userName,
        level: certificate.level,
        branchTitle: certificate.branchTitle,
        verificationCode: certificate.verificationCode,
        issuedAt: certificate.issuedAt
      }}
    />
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
