import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Do It For Love',
  description: 'El programa completo de Hip Hop. 6 ramas, más de 200 lecciones: MCing, DJing, Breaking, Graffiti, Conocimiento y Producción. Empieza gratis.',
  openGraph: {
    title: 'Do It For Love — El Programa de Hip Hop',
    description: 'El programa completo de Hip Hop. 6 ramas, más de 200 lecciones. Empieza gratis.',
    url: 'https://hiphop-knowledge-hub.vercel.app/doforlove',
    type: 'website',
  },
}

export default function DoForLoveLayout({ children }: { children: React.ReactNode }) {
  return children
}
