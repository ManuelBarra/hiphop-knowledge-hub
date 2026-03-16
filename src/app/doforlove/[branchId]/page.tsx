'use client'

import { notFound, useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { BRANCHES } from '@/data/hiphop-data'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { getBranchSpecificTitle } from '@/types/ranks'
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Lock,
  ArrowUpRight,
  Star,
  BookOpen,
  Gamepad2,
  Trophy,
  Crown,
  Medal,
} from 'lucide-react'
import { canAccessLevel } from '@/lib/stripe'
import { jomorEase } from '@/lib/motion'

export default function BranchRoadmapPage() {
  const params = useParams()
  const branchId = params.branchId as string
  const branch = BRANCHES.find((b) => b.id === branchId)

  const { getBranchPoints, isLoading, isAuthenticated, isPremium } = useUserProgress()
  const [certCode, setCertCode] = useState<string | null>(null)
  const [certLoading, setCertLoading] = useState(false)

  if (!branch) {
    notFound()
  }

  const currentPoints = getBranchPoints(branchId)

  const getLevelStatus = (pointsRequired: number, index: number) => {
    if (currentPoints >= pointsRequired) {
      const nextLevel = branch.levels[index + 1]
      if (nextLevel && currentPoints >= nextLevel.pointsRequired) {
        return 'completed'
      }
      return 'current'
    }
    if (index === 0) return 'current'
    const prevLevel = branch.levels[index - 1]
    if (prevLevel && currentPoints >= prevLevel.pointsRequired) {
      return 'current'
    }
    return 'locked'
  }

  const maxPoints = branch.levels[branch.levels.length - 1].pointsRequired

  async function handleGenerateCert() {
    setCertLoading(true)
    try {
      const res = await fetch('/api/certificates/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ branchId })
      })
      if (res.ok) {
        const data = await res.json()
        setCertCode(data.code)
      }
    } finally {
      setCertLoading(false)
    }
  }

  const quickActions = [
    { href: `/doforlove/${branchId}/lessons`, icon: BookOpen, label: 'Lecciones', sub: 'Aprende los fundamentos' },
    { href: `/doforlove/${branchId}/quiz`, icon: Gamepad2, label: 'Quiz', sub: 'Pon a prueba tu conocimiento' },
    { href: '/leaderboard', icon: Trophy, label: 'Ranking', sub: 'Compara tu progreso' },
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href="/doforlove"
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-[11px] uppercase tracking-[0.1em]">Do for Love</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <div className="flex items-start gap-6 mb-8">
              <span className="text-6xl">{branch.emoji}</span>
              <div>
                <h1 className="text-[clamp(2rem,4vw,4.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
                  {branch.title}
                </h1>
                <p className="text-[var(--content-secondary)] font-light mt-3 max-w-xl leading-relaxed">
                  {branch.description}
                </p>
              </div>
            </div>

            {/* Sub-branches */}
            <div className="flex flex-wrap gap-2 mt-8">
              {branch.subBranches.map((sub) => (
                <span
                  key={sub}
                  className="text-[10px] px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-[0.08em] font-light"
                >
                  {sub}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-16 origin-left"
          />
        </div>
      </section>

      {/* Progress Section */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: jomorEase, delay: 0.4 }}
            className="py-10 border-b border-[var(--border-subtle)]"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
                  Tu progreso en {branch.title}
                </span>
                {isAuthenticated && (
                  <span className="text-[10px] px-3 py-1 border border-[var(--border-subtle)] text-[var(--content-secondary)] rounded-full uppercase tracking-wider font-light">
                    {getBranchSpecificTitle(
                      currentPoints >= 5000 ? 'Legend' : currentPoints >= 2000 ? 'King' : currentPoints >= 500 ? 'Writer' : 'Toy',
                      branchId
                    )}
                  </span>
                )}
              </div>
              {isLoading ? (
                <div className="w-16 h-6 bg-[var(--surface-overlay)] rounded animate-pulse" />
              ) : (
                <span className="text-[var(--accent)] font-light text-lg">{currentPoints} XP</span>
              )}
            </div>
            <div className="progress-bar h-1">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (currentPoints / maxPoints) * 100)}%` }}
                transition={{ duration: 0.8, ease: jomorEase }}
                className="progress-bar-fill"
              />
            </div>
            <div className="flex justify-between mt-4 text-[10px] text-[var(--content-muted)] uppercase tracking-wider">
              {branch.levels.map((level) => (
                <span key={level.rank}>{level.rank} ({level.pointsRequired})</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Actions - jomor grid */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border-subtle)]">
            {quickActions.map((action, i) => (
              <motion.div
                key={action.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: jomorEase }}
              >
                <Link
                  href={action.href}
                  className="group flex items-center justify-between py-8 md:px-10 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-center gap-5">
                    <action.icon className="w-5 h-5 text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-colors duration-500" />
                    <div>
                      <p className="text-[var(--content-primary)] font-light group-hover:text-[var(--accent)] transition-colors duration-500">
                        {action.label}
                      </p>
                      <p className="text-[11px] text-[var(--content-muted)] font-light mt-0.5">
                        {action.sub}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto">
          <div className="mb-16">
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
              Roadmap
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight text-[var(--content-primary)] tracking-tight">
              Tu camino
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-[var(--border-subtle)]" />

            <div className="space-y-0">
              {branch.levels.map((level, index) => {
                const status = getLevelStatus(level.pointsRequired, index)
                const isCompleted = status === 'completed'
                const isCurrent = status === 'current'
                const isLocked = status === 'locked'
                const num = String(index + 1).padStart(2, '0')

                return (
                  <motion.div
                    key={level.rank}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6, ease: jomorEase }}
                    className={`relative pl-14 py-10 border-b border-[var(--border-subtle)] ${isLocked ? 'opacity-30' : ''}`}
                  >
                    {/* Status dot */}
                    <div
                      className={`absolute left-2 top-12 w-5 h-5 rounded-full flex items-center justify-center z-10 ${
                        isCompleted
                          ? 'bg-[var(--feedback-success)]'
                          : isCurrent
                          ? 'bg-[var(--accent)]'
                          : 'bg-[var(--surface-elevated)]'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3 h-3 text-[var(--content-primary)]" />
                      ) : isCurrent ? (
                        <Star className="w-3 h-3 text-[var(--gray-950)]" />
                      ) : (
                        <Lock className="w-2.5 h-2.5 text-[var(--content-muted)]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3 flex-wrap">
                          <span className="text-xs text-[var(--content-muted)] font-light">{num}</span>
                          <h3 className={`text-xl font-light tracking-tight ${
                            isCurrent ? 'text-[var(--accent)]'
                            : isCompleted ? 'text-[var(--feedback-success)]'
                            : 'text-[var(--content-muted)]'
                          }`}>
                            {level.rank}
                          </h3>
                          {isCurrent && (
                            <span className="text-[10px] px-2.5 py-1 border border-[var(--accent)]/30 text-[var(--accent)] rounded-full uppercase tracking-wider font-light">
                              Nivel actual
                            </span>
                          )}
                          {isCompleted && (
                            <span className="text-[10px] px-2.5 py-1 border border-[var(--feedback-success)]/30 text-[var(--feedback-success)] rounded-full uppercase tracking-wider font-light">
                              Completado
                            </span>
                          )}
                          {/* Premium badge for King/Legend when XP ok but no premium */}
                          {!canAccessLevel(isPremium, level.rank) && !isLocked && (
                            <a
                              href="/pricing"
                              className="inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 border border-[var(--accent)]/40 text-[var(--accent)] rounded-full uppercase tracking-wider font-light hover:bg-[var(--accent)]/10 transition-colors"
                            >
                              <Crown className="w-3 h-3" />
                              Premium
                            </a>
                          )}
                        </div>
                        <p className="text-[var(--content-secondary)] font-light text-sm mb-6">{level.description}</p>

                        {/* Skills */}
                        <div>
                          <span className="text-[10px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-3">
                            Habilidades
                          </span>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {level.skills.map((skill, skillIndex) => (
                              <span
                                key={skillIndex}
                                className="flex items-center gap-2 text-sm text-[var(--content-secondary)] font-light"
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--feedback-success)] flex-shrink-0" />
                                ) : (
                                  <Circle className="w-3.5 h-3.5 text-[var(--content-muted)] flex-shrink-0" />
                                )}
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {isCurrent && !isLocked && canAccessLevel(isPremium, level.rank) && (
                          <Link
                            href={`/doforlove/${branchId}/lessons`}
                            className="mt-8 inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity duration-400"
                          >
                            Continuar aprendiendo
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        )}
                        {!canAccessLevel(isPremium, level.rank) && !isLocked && (
                          <a
                            href="/pricing"
                            className="mt-8 inline-flex items-center gap-3 text-sm font-light text-[var(--accent)] border border-[var(--accent)]/40 rounded-full px-6 py-2.5 hover:bg-[var(--accent)]/10 transition-all duration-400"
                          >
                            <Crown className="w-4 h-4" />
                            Activar Premium — €10 de por vida
                          </a>
                        )}
                      </div>

                      <span className="text-sm text-[var(--content-muted)] font-light ml-8 hidden md:block">
                        {level.pointsRequired} XP
                      </span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Certificate section — visible when Writer+ */}
      {isAuthenticated && currentPoints >= 500 && (
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-[90rem] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6, ease: jomorEase }}
              className="py-10 border-y border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Medal className="w-4 h-4 text-[var(--accent)]" />
                  <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
                    Certificado
                  </span>
                </div>
                <p className="text-[var(--content-primary)] font-light">
                  Certifica tu nivel en {branch.title}
                </p>
                <p className="text-sm text-[var(--content-muted)] font-light mt-1">
                  {certCode
                    ? 'Tu certificado ha sido generado'
                    : 'Genera un certificado verificable y compártelo'
                  }
                </p>
              </div>

              {certCode ? (
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[var(--content-secondary)] tracking-widest text-sm">{certCode}</span>
                  <Link
                    href={`/certificate/${certCode}`}
                    target="_blank"
                    className="inline-flex items-center gap-2 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-5 py-2.5 hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)] transition-all duration-500"
                  >
                    Ver certificado
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleGenerateCert}
                  disabled={certLoading}
                  className="inline-flex items-center gap-2 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-2.5 hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)] transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {certLoading ? 'Generando...' : 'Obtener certificado'}
                  <Medal className="w-4 h-4" />
                </button>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Login prompt */}
      {!isAuthenticated && (
        <section className="px-6 lg:px-12 pb-32">
          <div className="max-w-[90rem] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: jomorEase }}
              className="py-16 border-y border-[var(--border-subtle)] text-center"
            >
              <p className="text-[var(--content-secondary)] font-light mb-6">
                Inicia sesion para guardar tu progreso y desbloquear niveles
              </p>
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)] transition-all duration-500"
              >
                Entrar ahora
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  )
}
