import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Artículos, análisis y cultura Hip Hop. Historia, técnica, entrevistas y todo lo que necesitas saber.',
  openGraph: {
    title: 'Blog — Hip Hop 4 Life',
    description: 'Artículos, análisis y cultura Hip Hop.',
    url: 'https://hh4.life/blog',
    type: 'website',
  },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children
}
