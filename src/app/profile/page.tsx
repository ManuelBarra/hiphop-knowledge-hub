'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, PencilSimple, X, SpinnerGap, Crown,
  Microphone, VinylRecord, Person, PaintBrush, Brain, SlidersHorizontal,
  Trophy, Flame, BookOpen, Target, Medal, Lock, CheckCircle,
  InstagramLogo, MapPin, Star, Sparkle, DeviceMobile, ShieldCheck, SignOut,
} from '@phosphor-icons/react'
import Link from 'next/link'
import { Achievement, getRarityColor, getRarityGradient } from '@/data/achievements'

// ─── Types ───────────────────────────────────────────────────────────────────

type UserProfile = {
  id: string
  name: string | null
  email: string | null
  image: string | null
  role: string
  bio: string | null
  instagram: string | null
  location: string | null
  isPremium: boolean
  isInTrial: boolean
  isArtist: boolean
  premiumExpiresAt: string | null
  premiumSource: string | null
  trialEndsAt: string | null
  createdAt: string
  artistProfile: {
    stageName: string
    bio: string | null
    instagram: string | null
    soundcloud: string | null
    spotify: string | null
    youtube: string | null
    website: string | null
    isVerified: boolean
    avatarUrl: string | null
  } | null
}

type UserStats = {
  totalPoints: number
  currentStreak: number
  lessonsCompleted: number
  quizzesPassed: number
  graffitiPieces: number
  branches: { branchId: string; points: number }[]
}

type AchievementWithStatus = Achievement & {
  unlocked: boolean
  unlockedAt?: string
}

// ─── Config ──────────────────────────────────────────────────────────────────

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
  mcing: 'MCing', djing: 'DJing', breaking: 'Breaking',
  graffiti: 'Graffiti', knowledge: 'Knowledge', production: 'Production',
}

function getRank(xp: number) {
  if (xp >= 5000) return { name: 'Legend', icon: '🔥', color: 'text-orange-400', next: null, required: 5000 }
  if (xp >= 2000) return { name: 'King', icon: '👑', color: 'text-amber-400', next: 'Legend', required: 5000 }
  if (xp >= 500) return { name: 'Writer', icon: '✍️', color: 'text-purple-400', next: 'King', required: 2000 }
  return { name: 'Toy', icon: '🧸', color: 'text-[var(--content-secondary)]', next: 'Writer', required: 500 }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Avatar({ src, name, size = 80 }: { src?: string | null; name?: string | null; size?: number }) {
  const [error, setError] = useState(false)
  const initial = (name || 'U').charAt(0).toUpperCase()
  if (src && !error) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name || 'Avatar'}
        onError={() => setError(true)}
        className="rounded-full object-cover shrink-0"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <div
      className="rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center font-bold text-white shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.35 }}
    >
      {initial}
    </div>
  )
}

function Badge({ children, variant }: { children: React.ReactNode; variant: 'head' | 'premium' | 'trial' | 'admin' | 'member' }) {
  const styles = {
    head: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    premium: 'bg-purple-500/15 text-purple-400 border border-purple-500/30',
    trial: 'bg-green-500/15 text-green-400 border border-green-500/30',
    admin: 'bg-red-500/15 text-red-400 border border-red-500/30',
    member: 'bg-[var(--surface-overlay)] text-[var(--content-muted)] border border-[var(--border-subtle)]',
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${styles[variant]}`}>
      {children}
    </span>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [stats, setStats] = useState<UserStats | null>(null)
  const [achievements, setAchievements] = useState<AchievementWithStatus[]>([])
  const [achievementStats, setAchievementStats] = useState({ unlocked: 0, total: 0 })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'stats' | 'achievements' | 'security'>('stats')

  // Sessions state
  type LoginSession = { id: string; device: string | null; ip: string | null; createdAt: string; lastSeenAt: string }
  const [sessions, setSessions] = useState<LoginSession[]>([])
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
  const [sessionsLoading, setSessionsLoading] = useState(false)
  const [revokingId, setRevokingId] = useState<string | null>(null)

  // Edit modal
  const [showEditModal, setShowEditModal] = useState(false)
  const [editForm, setEditForm] = useState({ name: '', image: '', bio: '', instagram: '', location: '' })
  const [editSaving, setEditSaving] = useState(false)
  const [editError, setEditError] = useState('')

  const loadProfile = useCallback(async () => {
    try {
      const [profileRes, progressRes, achievementsRes] = await Promise.all([
        fetch('/api/user/profile'),
        fetch('/api/user/progress'),
        fetch('/api/achievements'),
      ])

      if (profileRes.ok) {
        const profileData = await profileRes.json()
        setUserProfile(profileData)
      }

      if (progressRes.ok) {
        const progressData = await progressRes.json()
        if (progressData.progress) {
          setStats({
            totalPoints: progressData.progress.totalPoints || 0,
            currentStreak: progressData.progress.currentStreak || 0,
            lessonsCompleted: progressData.progress.lessonProgress?.length || 0,
            quizzesPassed: progressData.progress.quizAttempts?.filter((q: { passed: boolean }) => q.passed).length || 0,
            graffitiPieces: progressData.graffitiCount || 0,
            branches: progressData.progress.branches || [],
          })
        }
      }

      if (achievementsRes.ok) {
        const achievementsData = await achievementsRes.json()
        if (achievementsData.achievements) {
          setAchievements(achievementsData.achievements)
          setAchievementStats({ unlocked: achievementsData.unlockedCount, total: achievementsData.totalCount })
        }
      }

      // Trigger achievement check silently
      fetch('/api/achievements', { method: 'POST' }).catch(() => {})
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
    if (session?.user) loadProfile()
  }, [session, loadProfile])

  const openEditModal = () => {
    setEditForm({
      name: userProfile?.name || session?.user?.name || '',
      image: userProfile?.image || session?.user?.image || '',
      bio: userProfile?.bio || '',
      instagram: userProfile?.instagram || '',
      location: userProfile?.location || '',
    })
    setEditError('')
    setShowEditModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setEditSaving(true)
    setEditError('')
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      if (res.ok) {
        const updated = await res.json()
        setUserProfile(prev => prev ? { ...prev, ...updated } : prev)
        setShowEditModal(false)
      } else {
        const data = await res.json()
        setEditError(data.error || 'Error al guardar')
      }
    } catch {
      setEditError('Error de conexión')
    } finally {
      setEditSaving(false)
    }
  }

  const loadSessions = useCallback(async () => {
    setSessionsLoading(true)
    try {
      const res = await fetch('/api/auth/sessions')
      if (res.ok) {
        const data = await res.json()
        setSessions(data.sessions)
        setCurrentSessionId(data.currentSessionId ?? null)
      }
    } catch {
      // silent
    } finally {
      setSessionsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (activeTab === 'security' && sessions.length === 0) {
      loadSessions()
    }
  }, [activeTab, sessions.length, loadSessions])

  const handleRevokeSession = async (id: string) => {
    setRevokingId(id)
    try {
      const res = await fetch(`/api/auth/sessions/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setSessions(prev => prev.filter(s => s.id !== id))
      }
    } catch {
      // silent
    } finally {
      setRevokingId(null)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-[var(--surface-base)] flex items-center justify-center">
        <SpinnerGap size={28} className="text-[var(--accent)] animate-spin" />
      </div>
    )
  }

  if (!session?.user) return null

  const rank = getRank(stats?.totalPoints || 0)
  const progressPct = rank.next
    ? Math.min(((stats?.totalPoints || 0) / rank.required) * 100, 100)
    : 100

  const isAdmin = userProfile?.role === 'admin'
  const isHead = userProfile?.isArtist
  const isPremium = userProfile?.isPremium && !isHead && !userProfile.isInTrial
  const isInTrial = userProfile?.isInTrial && !isHead

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">

      {/* ── Top bar ── */}
      <header className="border-b border-[var(--border-default)] px-4 sm:px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link
            href="/doforlove"
            className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors text-sm"
          >
            <ArrowLeft size={18} />
            <span>Hub</span>
          </Link>
          <button
            onClick={openEditModal}
            className="flex items-center gap-1.5 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] border border-[var(--border-default)] hover:border-[var(--border-strong)] rounded-full px-3 py-1.5 transition-all"
          >
            <PencilSimple size={13} />
            Editar perfil
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-4">

        {/* ── Profile card ── */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6"
        >
          {/* Avatar + name + badges */}
          <div className="flex items-start gap-4 mb-5">
            <Avatar
              src={userProfile?.image || session.user?.image}
              name={userProfile?.name || session.user?.name}
              size={72}
            />
            <div className="flex-1 min-w-0">
              <h1 className="text-xl font-semibold text-[var(--content-primary)] leading-tight truncate">
                {userProfile?.name || session.user?.name || 'Usuario'}
              </h1>
              <p className="text-sm text-[var(--content-muted)] mt-0.5 truncate">
                {userProfile?.email || session.user?.email}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {isAdmin && (
                  <Badge variant="admin">
                    <Star size={9} weight="fill" /> Admin
                  </Badge>
                )}
                {isHead && (
                  <Badge variant="head">
                    <Sparkle size={9} weight="fill" /> Hip Hop Head
                  </Badge>
                )}
                {isPremium && (
                  <Badge variant="premium">
                    <Star size={9} weight="fill" /> Premium
                  </Badge>
                )}
                {isInTrial && (
                  <Badge variant="trial">
                    <Star size={9} /> Trial
                  </Badge>
                )}
                {!isAdmin && !isHead && !isPremium && !isInTrial && (
                  <Badge variant="member">
                    Member
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Bio */}
          {userProfile?.bio && (
            <p className="text-sm text-[var(--content-secondary)] leading-relaxed mb-4">
              {userProfile.bio}
            </p>
          )}

          {/* Social + location row */}
          {(userProfile?.instagram || userProfile?.location) && (
            <div className="flex flex-wrap gap-4 mb-5">
              {userProfile.instagram && (
                <a
                  href={`https://instagram.com/${userProfile.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
                >
                  <InstagramLogo size={14} />
                  @{userProfile.instagram}
                </a>
              )}
              {userProfile.location && (
                <span className="flex items-center gap-1.5 text-xs text-[var(--content-muted)]">
                  <MapPin size={14} />
                  {userProfile.location}
                </span>
              )}
            </div>
          )}

          {/* XP + rank */}
          <div className="mb-5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className={`font-medium ${rank.color}`}>
                {rank.icon} {rank.name}
              </span>
              <span className="text-[var(--content-secondary)]">{stats?.totalPoints || 0} XP</span>
            </div>
            <div className="h-1.5 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              />
            </div>
            {rank.next && (
              <p className="text-[10px] text-[var(--content-muted)] mt-1">
                {rank.required - (stats?.totalPoints || 0)} XP para {rank.next}
              </p>
            )}
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Flame size={16} className="text-orange-500" />, value: stats?.currentStreak || 0, label: 'Racha' },
              { icon: <BookOpen size={16} className="text-blue-500" />, value: stats?.lessonsCompleted || 0, label: 'Lecciones' },
              { icon: <Trophy size={16} className="text-amber-500" />, value: achievementStats.unlocked, label: 'Logros' },
            ].map(({ icon, value, label }) => (
              <div key={label} className="text-center p-3 bg-[var(--surface-overlay)] rounded-xl">
                <div className="flex justify-center mb-1">{icon}</div>
                <p className="text-xl font-bold text-[var(--content-primary)]">{value}</p>
                <p className="text-[10px] text-[var(--content-muted)]">{label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* ── Head card ── */}
        {isHead && userProfile.artistProfile && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="bg-[var(--surface-raised)] border border-amber-500/20 rounded-2xl p-6"
          >
            <div className="flex items-start gap-3 mb-4">
              <Avatar
                src={userProfile.artistProfile.avatarUrl}
                name={userProfile.artistProfile.stageName}
                size={48}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-semibold text-[var(--content-primary)]">
                    {userProfile.artistProfile.stageName}
                  </h2>
                  {userProfile.artistProfile.isVerified && (
                    <span className="text-[9px] bg-amber-500/15 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      Verificado
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-amber-400/80 uppercase tracking-wider mt-0.5">Hip Hop Head</p>
              </div>
            </div>

            {userProfile.artistProfile.bio && (
              <p className="text-sm text-[var(--content-secondary)] leading-relaxed mb-4">
                {userProfile.artistProfile.bio}
              </p>
            )}

            {/* Social links */}
            {(userProfile.artistProfile.instagram || userProfile.artistProfile.soundcloud ||
              userProfile.artistProfile.spotify || userProfile.artistProfile.youtube ||
              userProfile.artistProfile.website) && (
              <div className="flex flex-wrap gap-3">
                {userProfile.artistProfile.instagram && (
                  <a href={`https://instagram.com/${userProfile.artistProfile.instagram.replace('@', '')}`}
                    target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors flex items-center gap-1">
                    <InstagramLogo size={13} /> Instagram
                  </a>
                )}
                {userProfile.artistProfile.soundcloud && (
                  <a href={userProfile.artistProfile.soundcloud} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors">
                    SoundCloud
                  </a>
                )}
                {userProfile.artistProfile.spotify && (
                  <a href={userProfile.artistProfile.spotify} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors">
                    Spotify
                  </a>
                )}
                {userProfile.artistProfile.youtube && (
                  <a href={userProfile.artistProfile.youtube} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors">
                    YouTube
                  </a>
                )}
                {userProfile.artistProfile.website && (
                  <a href={userProfile.artistProfile.website} target="_blank" rel="noopener noreferrer"
                    className="text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors">
                    Web
                  </a>
                )}
              </div>
            )}
          </motion.section>
        )}

        {/* ── Premium card ── */}
        {(isPremium || isInTrial) && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="bg-[var(--surface-raised)] border border-purple-500/20 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Star size={16} className="text-purple-400" weight="fill" />
              <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wider">
                {isInTrial ? 'Trial Activo' : 'Premium'}
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['Feedback IA · Cereal Bars', 'Acceso a Hip Hop Heads', 'Sin límites de herramientas', 'Contenido exclusivo'].map(feature => (
                <div key={feature} className="flex items-center gap-1.5 text-xs text-[var(--content-secondary)]">
                  <CheckCircle size={12} className="text-purple-400 shrink-0" weight="fill" />
                  {feature}
                </div>
              ))}
            </div>
            {isInTrial && userProfile.trialEndsAt && (
              <p className="text-[11px] text-[var(--content-muted)] mt-3">
                Trial hasta: {new Date(userProfile.trialEndsAt).toLocaleDateString('es-ES')}
                {' · '}
                <Link href="/pricing" className="text-purple-400 hover:underline">Mejorar plan</Link>
              </p>
            )}
            {isPremium && userProfile?.premiumExpiresAt && (
              <p className="text-[11px] text-[var(--content-muted)] mt-3">
                Activo hasta: {new Date(userProfile.premiumExpiresAt).toLocaleDateString('es-ES')}
              </p>
            )}
          </motion.section>
        )}

        {/* ── Tabs ── */}
        <div className="flex gap-2">
          {([
            { id: 'stats', icon: <Target size={14} />, label: 'Estadísticas' },
            { id: 'achievements', icon: <Medal size={14} />, label: `Logros (${achievementStats.unlocked}/${achievementStats.total})` },
            { id: 'security', icon: <ShieldCheck size={14} />, label: 'Seguridad' },
          ] as const).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-[var(--surface-raised)] text-[var(--content-primary)] border border-[var(--border-default)]'
                  : 'text-[var(--content-muted)] hover:text-[var(--content-secondary)]'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Stats tab ── */}
        {activeTab === 'stats' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-[var(--content-primary)] mb-4 flex items-center gap-2">
                <Crown size={16} className="text-amber-500" />
                Progreso por Rama
              </h2>
              <div className="space-y-4">
                {Object.keys(branchNames).map(branchId => {
                  const Icon = branchIcons[branchId]
                  const pts = stats?.branches.find(b => b.branchId === branchId)?.points || 0
                  const branchRank = getRank(pts)
                  return (
                    <div key={branchId}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${branchColors[branchId]} flex items-center justify-center`}>
                            <Icon size={13} className="text-white" />
                          </div>
                          <span className="text-sm text-[var(--content-primary)]">{branchNames[branchId]}</span>
                        </div>
                        <span className="text-xs text-[var(--content-muted)]">{pts} XP · {branchRank.name}</span>
                      </div>
                      <div className="h-1.5 bg-[var(--surface-overlay)] rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${branchColors[branchId]} rounded-full`}
                          style={{ width: `${Math.min((pts / 5000) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Quizzes aprobados', value: stats?.quizzesPassed || 0 },
                { label: 'Piezas graffiti', value: stats?.graffitiPieces || 0 },
                { label: 'Racha máxima', value: `${stats?.currentStreak || 0}d` },
                { label: 'Miembro desde', value: userProfile?.createdAt ? new Date(userProfile.createdAt).getFullYear() : '—' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-xl p-4">
                  <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-wider">{label}</p>
                  <p className="text-2xl font-light text-[var(--content-primary)] mt-1">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Achievements tab ── */}
        {activeTab === 'achievements' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {(['progress', 'mastery', 'social', 'special'] as const).map(category => {
              const list = achievements.filter(a => a.category === category)
              if (!list.length) return null
              const categoryLabel = { progress: 'Progreso', mastery: 'Maestría', social: 'Social', special: 'Especiales' }[category]
              return (
                <div key={category} className="bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl p-6">
                  <h2 className="text-sm font-semibold text-[var(--content-primary)] mb-4">{categoryLabel}</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {list.map(achievement => (
                      <motion.div
                        key={achievement.id}
                        whileHover={{ scale: 1.02 }}
                        className={`p-4 rounded-xl border transition-all ${
                          achievement.unlocked
                            ? `bg-gradient-to-br ${getRarityGradient(achievement.rarity)} border-transparent`
                            : 'bg-[var(--surface-overlay)] border-[var(--border-subtle)] opacity-50'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span className="text-2xl">{achievement.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1">
                              <h3 className="text-xs font-semibold text-[var(--content-primary)] truncate">{achievement.name}</h3>
                              {achievement.unlocked
                                ? <CheckCircle size={12} className="text-green-400 shrink-0" weight="fill" />
                                : <Lock size={10} className="text-[var(--content-muted)] shrink-0" />}
                            </div>
                            <p className="text-[10px] text-[var(--content-secondary)] line-clamp-2 mt-0.5">{achievement.description}</p>
                            <p className={`text-[10px] mt-1 ${getRarityColor(achievement.rarity)}`}>+{achievement.xpReward} XP</p>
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

      {/* ── Edit modal ── */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 z-50"
            onClick={() => setShowEditModal(false)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-[var(--surface-raised)] rounded-2xl border border-[var(--border-default)] p-6 w-full max-w-md"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-semibold text-[var(--content-primary)]">Editar perfil</h2>
                <button onClick={() => setShowEditModal(false)} className="text-[var(--content-muted)] hover:text-[var(--content-primary)]">
                  <X size={18} />
                </button>
              </div>

              {/* Avatar preview */}
              <div className="flex items-center gap-3 mb-5">
                <Avatar src={editForm.image || session.user?.image} name={editForm.name || session.user?.name} size={52} />
                <div className="flex-1">
                  <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1">URL de avatar</label>
                  <input
                    type="url"
                    value={editForm.image}
                    onChange={e => setEditForm(f => ({ ...f, image: e.target.value }))}
                    placeholder="https://..."
                    className="w-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] rounded-lg px-3 py-1.5 text-xs text-[var(--content-primary)] focus:border-[var(--accent)] focus:outline-none placeholder:text-[var(--content-muted)]"
                  />
                </div>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1.5">Nombre</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))}
                    maxLength={50}
                    className="w-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1.5">
                    Bio <span className="normal-case text-[var(--content-muted)]">({editForm.bio.length}/160)</span>
                  </label>
                  <textarea
                    value={editForm.bio}
                    onChange={e => setEditForm(f => ({ ...f, bio: e.target.value.slice(0, 160) }))}
                    rows={2}
                    placeholder="Cuéntanos de ti..."
                    className="w-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:border-[var(--accent)] focus:outline-none resize-none placeholder:text-[var(--content-muted)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1.5">Instagram</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-muted)] text-sm">@</span>
                      <input
                        type="text"
                        value={editForm.instagram}
                        onChange={e => setEditForm(f => ({ ...f, instagram: e.target.value.replace(/^@/, '') }))}
                        placeholder="usuario"
                        className="w-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] rounded-lg pl-7 pr-3 py-2 text-sm text-[var(--content-primary)] focus:border-[var(--accent)] focus:outline-none placeholder:text-[var(--content-muted)]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] text-[var(--content-muted)] uppercase tracking-wider mb-1.5">Ciudad</label>
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={e => setEditForm(f => ({ ...f, location: e.target.value }))}
                      placeholder="Barcelona..."
                      maxLength={60}
                      className="w-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-sm text-[var(--content-primary)] focus:border-[var(--accent)] focus:outline-none placeholder:text-[var(--content-muted)]"
                    />
                  </div>
                </div>

                {editError && (
                  <p className="text-xs text-red-400">{editError}</p>
                )}

                <button
                  type="submit"
                  disabled={editSaving || !editForm.name.trim()}
                  className="w-full py-2.5 bg-[var(--accent)] text-black text-sm font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {editSaving && <SpinnerGap size={14} className="animate-spin" />}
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
