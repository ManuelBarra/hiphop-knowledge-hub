'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Crown, Medal, Flame, User } from '@phosphor-icons/react'
import { BRANCHES } from '@/data/hiphop-data'
import { calculateRank } from '@/types/ranks'
import { jomorEase } from '@/lib/motion'

interface LeaderboardEntry {
  rank: number
  userId: string
  name: string
  image: string | null
  totalPoints: number
  currentStreak: number
  branches: Record<string, number>
}

const TABS = [
  { id: 'global', label: 'Global' },
  ...BRANCHES.map((b) => ({ id: b.id, label: b.emoji + ' ' + b.title })),
]

export default function LeaderboardPage() {
  const [activeTab, setActiveTab] = useState('global')
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchLeaderboard = useCallback(async () => {
    setIsLoading(true)
    try {
      const url =
        activeTab === 'global'
          ? '/api/leaderboard?limit=50'
          : `/api/leaderboard?branch=${activeTab}&limit=50`
      const response = await fetch(url)
      if (response.ok) {
        const data = await response.json()
        setLeaderboard(data)
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    } finally {
      setIsLoading(false)
    }
  }, [activeTab])

  useEffect(() => {
    fetchLeaderboard()
  }, [fetchLeaderboard])

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-10 sm:pt-12 lg:pt-16 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 mb-8"
          >
            <ArrowLeft size={16} />
            <span className="text-[11px] uppercase tracking-[0.1em]">Inicio</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              El Ranking
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
              Leaderboard
            </h1>
            <div className="mt-6">
              <p className="text-[var(--content-secondary)] font-light">
                Cada XP cuenta. Cada lección suma. Aquí se ve quién trabaja de verdad.
              </p>
            </div>
          </motion.div>

          <div className="h-px bg-[var(--border-default)] mt-16" />
        </div>
      </section>

      {/* Tabs */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light whitespace-nowrap transition-all duration-400 ${
                  activeTab === tab.id
                    ? 'bg-white text-[var(--content-inverse)]'
                    : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:border-[var(--border-default)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto">
          {isLoading ? (
            <div className="space-y-0 divide-y divide-[var(--border-subtle)]">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-6 py-6">
                  <div className="w-8 h-8 bg-[var(--surface-overlay)] rounded-full animate-pulse" />
                  <div className="w-10 h-10 bg-[var(--surface-overlay)] rounded-full animate-pulse" />
                  <div className="flex-1">
                    <div className="h-4 w-32 bg-[var(--surface-overlay)] rounded animate-pulse mb-2" />
                    <div className="h-3 w-20 bg-[var(--surface-overlay)] rounded animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="py-24 text-center border-y border-[var(--border-subtle)]">
              <User size={48} className="text-[var(--content-muted)] mx-auto mb-6" />
              <h3 className="text-xl font-light text-[var(--content-primary)] mb-2">Nadie ha empezado todavía</h3>
              <p className="text-[var(--content-muted)] font-light mb-8">
                Sé el primero. Completa lecciones y quizzes para ganar XP y entrar en el ranking.
              </p>
              <Link
                href="/games/pasapalabra"
                className="inline-flex items-center gap-3 text-sm font-light text-[var(--gray-950)] bg-[var(--accent)] rounded-full px-6 py-2.5 hover:opacity-90 transition-opacity duration-400"
              >
                Jugar Pasapalabra
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {leaderboard.map((entry, index) => {
                const userRank = calculateRank(entry.totalPoints)

                return (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03, duration: 0.4, ease: jomorEase }}
                    className="grid grid-cols-12 items-center gap-4 py-6"
                  >
                    {/* Position */}
                    <div className="col-span-1">
                      <span className={`text-sm font-light ${
                        entry.rank === 1 ? 'text-[var(--accent)]'
                        : entry.rank <= 3 ? 'text-[var(--content-primary)]'
                        : 'text-[var(--content-muted)]'
                      }`}>
                        {String(entry.rank).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Avatar */}
                    <div className="col-span-1">
                      <div className="w-10 h-10 rounded-full bg-[var(--surface-overlay)] border border-[var(--border-subtle)] flex items-center justify-center text-sm font-light text-[var(--content-primary)] overflow-hidden">
                        {entry.image ? (
                          <Image src={entry.image} alt={entry.name} fill sizes="40px" className="object-cover" />
                        ) : (
                          entry.name.charAt(0).toUpperCase()
                        )}
                      </div>
                    </div>

                    {/* Name */}
                    <div className="col-span-5 md:col-span-6">
                      <p className="font-light text-[var(--content-primary)] truncate">{entry.name}</p>
                      <p className="text-xs text-[var(--content-muted)] font-light flex items-center gap-2 mt-0.5">
                        <span>{userRank.badge} {userRank.name}</span>
                        {entry.currentStreak > 0 && (
                          <span className="flex items-center gap-1 text-[var(--element-mcing)]">
                            <Flame size={12} />
                            {entry.currentStreak}
                          </span>
                        )}
                      </p>
                    </div>

                    {/* Points */}
                    <div className="col-span-5 md:col-span-4 text-right">
                      <span className="text-[var(--accent)] font-light">{entry.totalPoints}</span>
                      <span className="text-xs text-[var(--content-muted)] font-light ml-1.5">XP</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Footer */}
          <div className="mt-16 text-center">
            <p className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
              Completa lecciones · aprueba quizzes · pinta en el muro · sube al ranking
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
