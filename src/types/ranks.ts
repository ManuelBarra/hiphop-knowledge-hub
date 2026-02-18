// Sistema de Rangos - Business Profile 3.0
// Toy → Writer → King/Queen → Legend

export type RankLevel = 'Toy' | 'Writer' | 'King' | 'Legend';

export interface RankInfo {
  name: RankLevel;
  minPoints: number;
  maxPoints: number;
  title: string;
  description: string;
  badge: string;
  color: string;
}

export const RANKS: RankInfo[] = [
  {
    name: 'Toy',
    minPoints: 0,
    maxPoints: 499,
    title: 'Toy',
    description: 'Todos empezamos aqui. Es hora de demostrar tu valor.',
    badge: '🔰',
    color: 'text-[var(--content-muted)]'
  },
  {
    name: 'Writer',
    minPoints: 500,
    maxPoints: 1999,
    title: 'Writer',
    description: 'Tu nombre empieza a sonar. Tienes respeto.',
    badge: '🔥',
    color: 'text-[var(--element-mcing)]'
  },
  {
    name: 'King',
    minPoints: 2000,
    maxPoints: 4999,
    title: 'King / Queen',
    description: 'Dominas el arte. Conoces las raices y lideras.',
    badge: '👑',
    color: 'text-[var(--accent)]'
  },
  {
    name: 'Legend',
    minPoints: 5000,
    maxPoints: Infinity,
    title: 'Legend',
    description: 'Leyenda. Tu legado inspira a las nuevas generaciones.',
    badge: '💎',
    color: 'text-[var(--feedback-success)]'
  }
];

/**
 * Calcula el rango actual basado en los puntos
 */
export function calculateRank(points: number): RankInfo {
  const rank = RANKS.find(r => points >= r.minPoints && points <= r.maxPoints);
  return rank || RANKS[0];
}

/**
 * Calcula el progreso hacia el siguiente rango
 */
export function calculateProgress(points: number): {
  currentRank: RankInfo;
  nextRank: RankInfo | null;
  progressPercent: number;
  pointsToNext: number;
} {
  const currentRank = calculateRank(points);
  const currentIndex = RANKS.findIndex(r => r.name === currentRank.name);
  const nextRank = currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;

  if (!nextRank) {
    return {
      currentRank,
      nextRank: null,
      progressPercent: 100,
      pointsToNext: 0
    };
  }

  const pointsInCurrentRank = points - currentRank.minPoints;
  const pointsNeededForNext = nextRank.minPoints - currentRank.minPoints;
  const progressPercent = Math.min(100, (pointsInCurrentRank / pointsNeededForNext) * 100);
  const pointsToNext = nextRank.minPoints - points;

  return {
    currentRank,
    nextRank,
    progressPercent,
    pointsToNext
  };
}

/**
 * Obtiene el titulo dinamico segun la rama
 */
export function getBranchSpecificTitle(rank: RankLevel, branchId: string): string {
  if (rank === 'Writer') {
    switch (branchId) {
      case 'mcing': return 'Emcee';
      case 'djing': return 'DJ';
      case 'breaking': return 'B-Boy/B-Girl';
      case 'graffiti': return 'Writer';
      case 'knowledge': return 'Scholar';
      case 'production': return 'Producer';
      default: return 'Writer';
    }
  }
  return rank;
}
