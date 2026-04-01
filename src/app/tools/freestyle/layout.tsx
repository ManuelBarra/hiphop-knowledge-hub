import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Freestyle Training',
  description: 'Practica tu freestyle con beats, palabras aleatorias y temporizador. Mejora tu flow, improvisación y técnica de MC.',
  openGraph: {
    title: 'Freestyle Training — Practica tu Flow',
    description: 'Beats, palabras aleatorias y temporizador para practicar freestyle cuando quieras.',
    url: 'https://hiphop-knowledge-hub.vercel.app/tools/freestyle',
    type: 'website',
  },
}

export default function FreestyleLayout({ children }: { children: React.ReactNode }) {
  return children
}
