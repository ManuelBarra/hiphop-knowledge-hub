// Sistema de Achievements - Hip Hop Knowledge Hub

export type Achievement = {
  id: string
  name: string
  description: string
  icon: string // emoji
  category: 'progress' | 'mastery' | 'social' | 'special'
  requirement: {
    type: 'xp' | 'lessons' | 'quizzes' | 'streak' | 'branch' | 'graffiti' | 'certificate'
    value: number
    branchId?: string
  }
  xpReward: number
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
}

export const ACHIEVEMENTS: Achievement[] = [
  // ==================== PROGRESS ====================
  {
    id: 'first-steps',
    name: 'Primeros Pasos',
    description: 'Completa tu primera leccion',
    icon: '👶',
    category: 'progress',
    requirement: { type: 'lessons', value: 1 },
    xpReward: 10,
    rarity: 'common'
  },
  {
    id: 'student',
    name: 'Estudiante',
    description: 'Completa 10 lecciones',
    icon: '📚',
    category: 'progress',
    requirement: { type: 'lessons', value: 10 },
    xpReward: 50,
    rarity: 'common'
  },
  {
    id: 'scholar',
    name: 'Erudito',
    description: 'Completa 50 lecciones',
    icon: '🎓',
    category: 'progress',
    requirement: { type: 'lessons', value: 50 },
    xpReward: 200,
    rarity: 'rare'
  },
  {
    id: 'master-student',
    name: 'Maestro Estudiante',
    description: 'Completa 100 lecciones',
    icon: '🏆',
    category: 'progress',
    requirement: { type: 'lessons', value: 100 },
    xpReward: 500,
    rarity: 'epic'
  },

  // ==================== XP MILESTONES ====================
  {
    id: 'xp-100',
    name: 'Cien Puntos',
    description: 'Alcanza 100 XP',
    icon: '💯',
    category: 'progress',
    requirement: { type: 'xp', value: 100 },
    xpReward: 25,
    rarity: 'common'
  },
  {
    id: 'xp-500',
    name: 'Writer',
    description: 'Alcanza 500 XP y el rango Writer',
    icon: '✍️',
    category: 'progress',
    requirement: { type: 'xp', value: 500 },
    xpReward: 50,
    rarity: 'common'
  },
  {
    id: 'xp-2000',
    name: 'King',
    description: 'Alcanza 2000 XP y el rango King',
    icon: '👑',
    category: 'progress',
    requirement: { type: 'xp', value: 2000 },
    xpReward: 100,
    rarity: 'rare'
  },
  {
    id: 'xp-5000',
    name: 'Legend',
    description: 'Alcanza 5000 XP y el rango Legend',
    icon: '🔥',
    category: 'progress',
    requirement: { type: 'xp', value: 5000 },
    xpReward: 250,
    rarity: 'epic'
  },
  {
    id: 'xp-10000',
    name: 'Leyenda Viviente',
    description: 'Alcanza 10,000 XP',
    icon: '⭐',
    category: 'progress',
    requirement: { type: 'xp', value: 10000 },
    xpReward: 500,
    rarity: 'legendary'
  },

  // ==================== STREAKS ====================
  {
    id: 'streak-3',
    name: 'En Racha',
    description: 'Mantén una racha de 3 días',
    icon: '🔥',
    category: 'progress',
    requirement: { type: 'streak', value: 3 },
    xpReward: 30,
    rarity: 'common'
  },
  {
    id: 'streak-7',
    name: 'Semana Completa',
    description: 'Mantén una racha de 7 días',
    icon: '📅',
    category: 'progress',
    requirement: { type: 'streak', value: 7 },
    xpReward: 75,
    rarity: 'rare'
  },
  {
    id: 'streak-30',
    name: 'Mes de Fuego',
    description: 'Mantén una racha de 30 días',
    icon: '🗓️',
    category: 'progress',
    requirement: { type: 'streak', value: 30 },
    xpReward: 300,
    rarity: 'epic'
  },
  {
    id: 'streak-100',
    name: 'Imparable',
    description: 'Mantén una racha de 100 días',
    icon: '💪',
    category: 'progress',
    requirement: { type: 'streak', value: 100 },
    xpReward: 1000,
    rarity: 'legendary'
  },

  // ==================== QUIZZES ====================
  {
    id: 'quiz-first',
    name: 'Primer Quiz',
    description: 'Completa tu primer quiz',
    icon: '❓',
    category: 'mastery',
    requirement: { type: 'quizzes', value: 1 },
    xpReward: 15,
    rarity: 'common'
  },
  {
    id: 'quiz-10',
    name: 'Quizero',
    description: 'Completa 10 quizzes',
    icon: '🧠',
    category: 'mastery',
    requirement: { type: 'quizzes', value: 10 },
    xpReward: 100,
    rarity: 'rare'
  },
  {
    id: 'quiz-50',
    name: 'Enciclopedia Humana',
    description: 'Completa 50 quizzes',
    icon: '📖',
    category: 'mastery',
    requirement: { type: 'quizzes', value: 50 },
    xpReward: 300,
    rarity: 'epic'
  },

  // ==================== BRANCH MASTERY ====================
  {
    id: 'mcing-master',
    name: 'Maestro MC',
    description: 'Alcanza 1000 XP en MCing',
    icon: '🎤',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'mcing' },
    xpReward: 150,
    rarity: 'rare'
  },
  {
    id: 'djing-master',
    name: 'Maestro DJ',
    description: 'Alcanza 1000 XP en DJing',
    icon: '🎧',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'djing' },
    xpReward: 150,
    rarity: 'rare'
  },
  {
    id: 'breaking-master',
    name: 'Maestro B-Boy',
    description: 'Alcanza 1000 XP en Breaking',
    icon: '🕺',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'breaking' },
    xpReward: 150,
    rarity: 'rare'
  },
  {
    id: 'graffiti-master',
    name: 'Maestro Writer',
    description: 'Alcanza 1000 XP en Graffiti',
    icon: '🎨',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'graffiti' },
    xpReward: 150,
    rarity: 'rare'
  },
  {
    id: 'knowledge-master',
    name: 'Historiador',
    description: 'Alcanza 1000 XP en Knowledge',
    icon: '📜',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'knowledge' },
    xpReward: 150,
    rarity: 'rare'
  },
  {
    id: 'production-master',
    name: 'Maestro Productor',
    description: 'Alcanza 1000 XP en Production',
    icon: '🎹',
    category: 'mastery',
    requirement: { type: 'branch', value: 1000, branchId: 'production' },
    xpReward: 150,
    rarity: 'rare'
  },

  // ==================== GRAFFITI ====================
  {
    id: 'first-piece',
    name: 'Primera Pieza',
    description: 'Crea tu primera pieza de graffiti',
    icon: '🖌️',
    category: 'social',
    requirement: { type: 'graffiti', value: 1 },
    xpReward: 20,
    rarity: 'common'
  },
  {
    id: 'graffiti-10',
    name: 'Prolífico',
    description: 'Crea 10 piezas de graffiti',
    icon: '🏙️',
    category: 'social',
    requirement: { type: 'graffiti', value: 10 },
    xpReward: 100,
    rarity: 'rare'
  },
  {
    id: 'graffiti-50',
    name: 'King de la Ciudad',
    description: 'Crea 50 piezas de graffiti',
    icon: '👑',
    category: 'social',
    requirement: { type: 'graffiti', value: 50 },
    xpReward: 300,
    rarity: 'epic'
  },

  // ==================== CERTIFICATES ====================
  {
    id: 'first-cert',
    name: 'Certificado',
    description: 'Obtén tu primer certificado',
    icon: '📜',
    category: 'mastery',
    requirement: { type: 'certificate', value: 1 },
    xpReward: 100,
    rarity: 'rare'
  },
  {
    id: 'cert-all',
    name: 'Graduado Hip Hop',
    description: 'Obtén certificados en las 6 ramas',
    icon: '🎓',
    category: 'mastery',
    requirement: { type: 'certificate', value: 6 },
    xpReward: 500,
    rarity: 'legendary'
  },

  // ==================== SPECIAL ====================
  {
    id: 'completionist',
    name: 'Completista',
    description: 'Desbloquea 20 logros',
    icon: '🏅',
    category: 'special',
    requirement: { type: 'xp', value: 0 }, // Special check
    xpReward: 250,
    rarity: 'epic'
  },
  {
    id: 'og',
    name: 'OG',
    description: 'Miembro desde el lanzamiento',
    icon: '👴',
    category: 'special',
    requirement: { type: 'xp', value: 0 }, // Special check based on date
    xpReward: 100,
    rarity: 'legendary'
  },
]

// Helper functions
export function getAchievementById(id: string): Achievement | undefined {
  return ACHIEVEMENTS.find(a => a.id === id)
}

export function getAchievementsByCategory(category: Achievement['category']): Achievement[] {
  return ACHIEVEMENTS.filter(a => a.category === category)
}

export function getAchievementsByRarity(rarity: Achievement['rarity']): Achievement[] {
  return ACHIEVEMENTS.filter(a => a.rarity === rarity)
}

export function getRarityColor(rarity: Achievement['rarity']): string {
  switch (rarity) {
    case 'common': return 'text-zinc-400 border-zinc-500'
    case 'rare': return 'text-blue-400 border-blue-500'
    case 'epic': return 'text-purple-400 border-purple-500'
    case 'legendary': return 'text-amber-400 border-amber-500'
  }
}

export function getRarityGradient(rarity: Achievement['rarity']): string {
  switch (rarity) {
    case 'common': return 'from-zinc-600 to-zinc-700'
    case 'rare': return 'from-blue-500 to-blue-700'
    case 'epic': return 'from-purple-500 to-purple-700'
    case 'legendary': return 'from-amber-500 to-orange-600'
  }
}
