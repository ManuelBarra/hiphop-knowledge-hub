import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Graffiti Challenge',
  description: 'Galería de piezas y canvas de spray digital. Crea tu pieza en superficies reales de todo el mundo.',
  openGraph: {
    title: 'Graffiti Challenge — Crea tu Pieza',
    description: 'Canvas de spray 3D en el navegador. Elige tu fondo, tus caps y tu estilo.',
    url: 'https://hiphop-knowledge-hub.vercel.app/graffiti',
    type: 'website',
  },
}

export default function GraffitiLayout({ children }: { children: React.ReactNode }) {
  return children
}
