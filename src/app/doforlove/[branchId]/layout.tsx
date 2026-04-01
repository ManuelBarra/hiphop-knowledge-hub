import type { Metadata } from 'next'
import { BRANCHES } from '@/data/hiphop-data'

const BRANCH_DESCRIPTIONS: Record<string, string> = {
  mcing: 'Aprende MCing: técnica de rima, flow, métrica y freestyling. De Toy a Legend paso a paso.',
  djing: 'Aprende DJing: scratch, mezcla, historia del turntablism y producción. Fundamentos y técnica.',
  breaking: 'Aprende Breaking: footwork, powermoves, freezes y la historia del deporte olímpico.',
  graffiti: 'Aprende Graffiti: lettering, estilos, historia y técnica. De tus primeras letras al wildstyle.',
  knowledge: 'Conocimiento Hip Hop: historia, los cinco elementos, cultura y raíces del movimiento.',
  production: 'Aprende producción musical Hip Hop: sampling, beatmaking, mezcla y masterización.',
}

interface Props {
  params: Promise<{ branchId: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branchId } = await params
  const branch = BRANCHES.find((b) => b.id === branchId)
  const name = branch?.name ?? branchId
  const description = BRANCH_DESCRIPTIONS[branchId] ?? `Lecciones de ${name} en Hip Hop for Life.`

  return {
    title: name,
    description,
    openGraph: {
      title: `${name} — Hip Hop for Life`,
      description,
      url: `https://hiphop-knowledge-hub.vercel.app/doforlove/${branchId}`,
      type: 'website',
    },
  }
}

export default function BranchLayout({ children }: { children: React.ReactNode }) {
  return children
}
