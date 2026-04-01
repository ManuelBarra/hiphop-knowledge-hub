import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Artículos, análisis y cultura Hip Hop. Historia, técnica, entrevistas y todo lo que necesitas saber.',
  openGraph: {
    title: 'Blog — Hip Hop for Life',
    description: 'Artículos, análisis y cultura Hip Hop.',
    url: 'https://hiphop-knowledge-hub.vercel.app/blog',
    type: 'website',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
