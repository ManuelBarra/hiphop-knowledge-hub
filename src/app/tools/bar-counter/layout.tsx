import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cereal Bars — Analizador de Barras',
  description: 'Analiza tus barras de rap: cuenta sílabas, detecta esquemas de rima y mide la complejidad técnica. Sube tu nivel como MC.',
  openGraph: {
    title: 'Cereal Bars — Analizador de Barras',
    description: 'Analiza tus barras de rap: sílabas, rimas y estructura técnica.',
    url: 'https://hiphop-knowledge-hub.vercel.app/tools/bar-counter',
    type: 'website',
  },
}

export default function BarCounterLayout({ children }: { children: React.ReactNode }) {
  return children
}
