'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  User, Trophy, Flame, BookOpen, Medal, Target,
  Crown, SpinnerGap, ArrowLeft, Lock, CheckCircle,
  Microphone, VinylRecord, Person, PaintBrush, Brain, SlidersHorizontal,
  PencilSimple, X
} from '@phosphor-icons/react'
import { AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Achievement, getRarityColor, getRarityGradient } from '@/data/achievements'

type UserStats = {
  totalPoints: number
  currentStreak: number
  lessonsCompleted: number
  quizzesPassed: number
  certificatesEarned: number
  graffitiPieces: number
  branches: {
    branchId: string
    points: number
  }[]
}

type AchievementWithStatus = Achievement & {
  unlocked: boolean
  unlockedAt?: string
}

const branchIcons: Record<string, typeof Microphone> = {
  mcing: Microphone,
  djing: VinylRecord,
  breaking: Person,
  graffiti: PaintBrush,
  knowledge: Brain,
  production: SlidersHorizontal,
}

const branchColors: Record<string, string> = {
  mcing: 'from-red-500 to-orange-500',
  djing: 'from-blue-500 to-cyan-500',
  breaking: 'from-yellow-500 to-amber-500',
  graffiti: 'from-green-500 to-emerald-500',
  knowledge: 'from-purple-500 to-violet-500',
  production: 'from-pink-500 to-rose-500',
}

const branchNames: Record<string, string> = {
  mcing: 'MCing',
  djing: 'DJing',
  breaking: 'Breaking',
  graffiti: 'Graffiti',
  knowledge: 'Knowledge',
  production: 'Production',
}

function getRank(xp: number): { name: string; icon: string; color: string } {
  if (xp >= 5000) return { name: 'Legend', icon: '🔥', color: 'text-orange-500' }
  if (xp >= 2000) return { name: 'King', icon: '👑', color: 'text-amber-500' }
  if (xp >= 500) return { name: 'Writer', icon: '✍️', color: 'text-purple-500' }
  return { name: 'Toy', icon: '🧸', color: 'text-[var(--content-secondary)]' }
}

function getNextRank(xp: number): { name: string; required: number } | null {
  if (xp >= 5000) return null
  if (xp >= 2000) return { name: 'Legend', required: 5000 }
  if (xp >= 500) return { name: 'King', required: 2000 }
  return { name: 'Writer', required: 500 }
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [stats, setStats] = useState<UserStats | null>(null)
  const [achievements, setAchievements] = useState<AchievementWithStatus[]>([])
  const [achievementStats, setAchievementStats] = useState({ unlocked: 0, total: 0 })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'stats' | 'achievements'>('stats')
  const [showEditModal, setShowEditModal] = useState(false)
  const [editName, setEditName] = useState('')
  const [editImage, setEditImage] = useState('')
  const [editSaving, setEditSaving] = useState(false)

  const loadProfile = useCallback(async () => {
    try {
      const [progressRes, achievementsRes] = await Promise.all([
        fetch('/api/user/progress'),
        fetch('/api/achievements')
      ])

      const progressData = await progressRes.json()
      const achievementsData = await achievementsRes.json()

      if (progressData.progress) {
        setStats({
          totalPoints: progressData.progress.totalPoints || 0,
          currentStreak: progressData.progress.currentStreak || 0,
          lessonsCompleted: progressData.progress.lessonProgress?.length || 0,
          quizzesPassed: progressData.progress.quizAttempts?.filter((q: { passed: boolean }) => q.passed).length || 0,
          certificatesEarned: progressData.certificates?.length || 0,
          graffitiPieces: progressData.graffitiCount || 0,
          branches: progressData.progress.branches || []
        })
      }

      if (achievementsData.achievements) {
        setAchievements(achievementsData.achievements)
        setAchievementStats({
          unlocked: achievementsData.unlockedCount,
          total: achievementsData.totalCount
        })
      }

      // Check for new achievements
      await fetch('/api/achievements', { method: 'POST' })
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login?callbackUrl=/profile')
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user) {
      loadProfile()
    }
  }, [session, loadProfile])

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[var(--surface-base)] to-[var(--surface-raised)] flex items-center justify-center">
        <SpinnerGap size={32} className="text-purple-500 animate-spin" />
      </div>
    )
  }

  if (!session?.user) return null

  const rank = getRank(stats?.totalPoints || 0)
  const nextRank = getNextRank(stats?.totalPoints || 0)
  const progress = nextRank
    ? ((stats?.totalPoints || 0) / nextRank.required) * 100
    : 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--surface-base)] via-[var(--surface-raised)] to-[var(--surface-base)]">
      {/* Header */}
      <header className="border-b border-[var(--border-default)] bg-black/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/doforlove" className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)]">
            <ArrowLeft size={20} />
            <span>Hub</span>
          </Link>
          <div className="flex items-center gap-3">
            <User size={20} className="text-purple-500" />
            <span className="font-bold text-[var(--content-primary)]">Perfil</span>
            <button
              onClick={() => {
                setEditName(session?.user?.name ?? '')
                setEditImage(session?.user?.image ?? '')
                setShowEditModal(true)
              }}
              aria-label="Editar perfil"
              className="p-1.5 rounded-lg text-[var(--content-secondary)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-overlay)] transition-colors"
            >
              <PencilSimple size={16} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl">
              {rank.icon}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--content-primary)]">{session.user.name || 'Usuario'}</h1>
              <p className={`font-medium ${rank.color}`}>{rank.name}</p>
            </div>
          </div>

          {/* XP Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-[var(--content-secondary)]">XP Total</span>
              <span className="text-[var(--content-primary)] font-bold">{stats?.totalPoints || 0} XP</span>
            </div>
            <div className="h-3 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              />
            </div>
            {nextRank && (
              <p className="text-xs text-[var(--content-secondary)] mt-1">
                {nextRank.required - (stats?.totalPoints || 0)} XP para {nextRank.name}
              </p>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-[var(--surface-overlay)] rounded-xl">
              <Flame size={20} className="text-orange-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.currentStreak || 0}</p>
              <p className="text-xs text-[var(--content-secondary)]">Racha</p>
            </div>
            <div className="text-center p-3 bg-[var(--surface-overlay)] rounded-xl">
              <BookOpen size={20} className="text-blue-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.lessonsCompleted || 0}</p>
              <p className="text-xs text-[var(--content-secondary)]">Lecciones</p>
            </div>
            <div className="text-center p-3 bg-[var(--surface-overlay)] rounded-xl">
              <Trophy size={20} className="text-amber-500 mx-auto mb-1" />
              <p className="text-2xl font-bold text-[var(--content-primary)]">{achievementStats.unlocked}</p>
              <p className="text-xs text-[var(--content-secondary)]">Logros</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'stats'
                ? 'bg-purple-500 text-[var(--content-primary)]'
                : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            <Target size={16} className="inline mr-2" />
            Estadísticas
          </button>
          <button
            onClick={() => setActiveTab('achievements')}
            className={`flex-1 py-3 px-4 rounded-xl font-medium transition-all ${
              activeTab === 'achievements'
                ? 'bg-purple-500 text-[var(--content-primary)]'
                : 'bg-[var(--surface-overlay)] text-[var(--content-secondary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            <Medal size={16} className="inline mr-2" />
            Logros ({achievementStats.unlocked}/{achievementStats.total})
          </button>
        </div>

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Branch Progress */}
            <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6">
              <h2 className="text-lg font-bold text-[var(--content-primary)] mb-4 flex items-center gap-2">
                <Crown size={20} className="text-amber-500" />
                Progreso por Rama
              </h2>
              <div className="space-y-4">
                {Object.keys(branchNames).map(branchId => {
                  const Icon = branchIcons[branchId]
                  const branchData = stats?.branches.find(b => b.branchId === branchId)
                  const points = branchData?.points || 0
                  const branchRank = getRank(points)

                  return (
                    <div key={branchId}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${branchColors[branchId]} flex items-center justify-center`}>
                            <Icon size={16} className="text-[var(--content-primary)]" />
                          </div>
                          <span className="text-[var(--content-primary)] font-medium">{branchNames[branchId]}</span>
                        </div>
                        <span className="text-sm text-[var(--content-secondary)]">{points} XP · {branchRank.name}</span>
                      </div>
                      <div className="h-2 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${branchColors[branchId]}`}
                          style={{ width: `${Math.min((points / 5000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <p className="text-[var(--content-secondary)] text-sm">Quizzes Aprobados</p>
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.quizzesPassed || 0}</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <p className="text-[var(--content-secondary)] text-sm">Certificados</p>
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.certificatesEarned || 0}</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <p className="text-[var(--content-secondary)] text-sm">Piezas de Graffiti</p>
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.graffitiPieces || 0}</p>
              </div>
              <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                <p className="text-[var(--content-secondary)] text-sm">Racha Máxima</p>
                <p className="text-2xl font-bold text-[var(--content-primary)]">{stats?.currentStreak || 0} días</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {['progress', 'mastery', 'social', 'special'].map(category => {
              const categoryAchievements = achievements.filter(a => a.category === category)
              if (categoryAchievements.length === 0) return null

              return (
                <div key={category} className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6">
                  <h2 className="text-lg font-bold text-[var(--content-primary)] mb-4 capitalize">
                    {category === 'progress' && 'Progreso'}
                    {category === 'mastery' && 'Maestría'}
                    {category === 'social' && 'Social'}
                    {category === 'special' && 'Especiales'}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {categoryAchievements.map(achievement => (
                      <motion.div
                        key={achievement.id}
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          achievement.unlocked
                            ? `bg-gradient-to-br ${getRarityGradient(achievement.rarity)} border-transparent`
                            : 'bg-[var(--surface-overlay)] border-[var(--border-strong)] opacity-60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-3xl">{achievement.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <h3 className="font-bold text-[var(--content-primary)] text-sm truncate">
                                {achievement.name}
                              </h3>
                              {achievement.unlocked ? (
                                <CheckCircle size={16} className="text-green-400 shrink-0" weight="fill" />
                              ) : (
                                <Lock size={12} className="text-[var(--content-secondary)] shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-[var(--content-primary)] line-clamp-2">
                              {achievement.description}
                            </p>
                            <p className={`text-xs mt-1 ${getRarityColor(achievement.rarity)}`}>
                              +{achievement.xpReward} XP
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}
      </main>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setShowEditModal(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Editar perfil"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-[var(--surface-raised)] rounded-2xl border border-[var(--border-default)] p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[var(--content-primary)]">Editar perfil</h2>
                <button onClick={() => setShowEditModal(false)} aria-label="Cerrar" className="text-[var(--content-secondary)] hover:text-[var(--content-primary)]">
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault()
                  setEditSaving(true)
                  try {
                    const res = await fetch('/api/user/profile', {
                      method: 'PATCH',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ name: editName, image: editImage }),
                    })
                    if (res.ok) {
                      setShowEditModal(false)
                      // Refresh session data via page reload (simplest approach)
                      window.location.reload()
                    }
                  } catch {}
                  finally { setEditSaving(false) }
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="edit-name" className="block text-xs text-[var(--content-secondary)] uppercase tracking-wider mb-1.5">
                    Nombre
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    maxLength={50}
                    className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:border-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="edit-image" className="block text-xs text-[var(--content-secondary)] uppercase tracking-wider mb-1.5">
                    URL de avatar
                  </label>
                  <input
                    id="edit-image"
                    type="url"
                    value={editImage}
                    onChange={e => setEditImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:border-purple-500 focus:outline-none placeholder:text-[var(--content-tertiary)]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={editSaving || !editName.trim()}
                  className="w-full py-2.5 bg-purple-500 text-[var(--content-primary)] rounded-lg text-sm font-medium hover:bg-purple-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {editSaving ? <SpinnerGap size={16} className="animate-spin" /> : null}
                  {editSaving ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
