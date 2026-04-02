'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { BRANCHES } from '@/data/hiphop-data'
import { useUserProgress } from '@/lib/hooks/useUserProgress'
import { RANKS } from '@/types/ranks'
import { ArrowUpRight, ArrowRight } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { jomorEase } from '@/lib/motion'
import PageHeader from '@/components/PageHeader'
import { StreetMentorWidget } from '@/components/agents/StreetMentorWidget'
import { AgentOfferModal } from '@/components/agents/AgentOfferModal'
import { useMoneyBrain } from '@/lib/hooks/useAgent'
import { useEffect } from 'react'

export default function DoForLovePage() {
  const { data: session } = useSession()
  const {
    isLoading,
    isAuthenticated,
    totalPoints,
    currentRank,
    currentStreak,
    getBranchPoints,
  } = useUserProgress()

  // Money Brain AI triggers
  const { offer, checkForOffer, dismissOffer, acceptOffer } = useMoneyBrain()

  useEffect(() => {
    if (isAuthenticated) {
      checkForOffer('dashboard_load')
    }
  }, [isAuthenticated, checkForOffer])

  return (
    <div className="min-h-screen">
      <PageHeader
        overline="El Mapa Completo"
        title={<>Do For <span className="italic text-[var(--accent)]">Love</span></>}
        description="Seis elementos. Un solo mapa. Lecciones de Toy a Legend, documentales esenciales, ejercicios prácticos y quizzes. Tu progreso, tu ritmo — pero siempre hacia adelante."
      />

      {/* Login prompt */}
      {!isAuthenticated && (
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-[90rem] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: jomorEase, delay: 0.4 }}
              className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 py-8 border-b border-[var(--border-subtle)]"
            >
              <div>
                <p className="text-[var(--content-primary)] font-light text-lg">Tu progreso, tu legado</p>
                <p className="text-[var(--content-muted)] text-sm font-light mt-1">
                  Inicia sesión para guardar tu progreso y aparecer en el ranking.
                </p>
              </div>
              <Link href="/auth/login">
                <span className="inline-flex items-center gap-3 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-[var(--content-primary)] hover:text-[var(--content-inverse)] transition-all duration-500">
                  Entrar ahora
                  <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Stats Row — only for authenticated users */}
      {isAuthenticated && (
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: jomorEase, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3"
          >
            {/* Stat 1 */}
            <div className="py-8 md:pr-12 border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-3">
                Rango Global
              </span>
              {isLoading ? (
                <div className="h-8 w-24 bg-[var(--surface-overlay)] rounded animate-pulse" />
              ) : (
                <p className="text-2xl font-light text-[var(--content-primary)]">
                  {currentRank.badge} {currentRank.name}
                </p>
              )}
            </div>

            {/* Stat 2 */}
            <div className="py-8 md:px-12 border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-3">
                Puntos Totales
              </span>
              {isLoading ? (
                <div className="h-8 w-24 bg-[var(--surface-overlay)] rounded animate-pulse" />
              ) : (
                <p className="text-2xl font-light text-[var(--content-primary)]">{totalPoints} XP</p>
              )}
            </div>

            {/* Stat 3 */}
            <div className="py-8 md:pl-12">
              <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-3">
                Racha Activa
              </span>
              {isLoading ? (
                <div className="h-8 w-24 bg-[var(--surface-overlay)] rounded animate-pulse" />
              ) : (
                <p className="text-2xl font-light text-[var(--content-primary)]">
                  {currentStreak} {currentStreak === 1 ? 'día' : 'días'}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {/* Street Mentor AI Recommendations */}
      {isAuthenticated && (
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-[50rem] mx-auto">
             <StreetMentorWidget />
          </div>
        </section>
      )}

      {/* Rank System */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: jomorEase }}
            className="flex flex-wrap items-center gap-8 py-6 border-y border-[var(--border-subtle)]"
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em]">
              Sistema de Rangos
            </span>
            {RANKS.map((rank) => (
              <span key={rank.name} className="text-sm text-[var(--content-secondary)] font-light flex items-center gap-2">
                <span>{rank.badge}</span>
                <span>{rank.title}</span>
                <span className="text-[var(--content-muted)] text-xs">({rank.minPoints}+)</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Branches — jomor numbered list style */}
      <section className="px-6 lg:px-12 py-24">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: jomorEase }}
            className="mb-16"
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
              Los Seis Caminos
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight text-[var(--content-primary)] tracking-tight">
              Elige tu elemento,{' '}
              <span className="italic text-[var(--accent)]">construye tu legado</span>
            </h2>
          </motion.div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {BRANCHES.map((branch, index) => {
              const branchPoints = getBranchPoints(branch.id)
              const num = String(index + 1).padStart(2, '0')

              return (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, ease: jomorEase, delay: index * 0.05 }}
                >
                  {/*
                    Patrón "stretched link":
                    - El <Link> absoluto cubre toda la fila → va al roadmap de la rama
                    - El chip "Lecciones →" tiene z-10 → va directo al contenido
                    Sin HTML inválido (no links anidados)
                  */}
                  <div className="group relative grid grid-cols-12 items-center gap-4 py-8 md:py-10">

                    {/* Link invisible que cubre toda la fila → roadmap */}
                    <Link
                      href={`/doforlove/${branch.id}`}
                      className="absolute inset-0 z-0"
                      aria-label={`Ver roadmap de ${branch.title}`}
                    />

                    {/* Number */}
                    <div className="col-span-1 relative z-10">
                      <span className="text-sm text-[var(--content-muted)] font-light">
                        {num}
                      </span>
                    </div>

                    {/* Emoji */}
                    <div className="col-span-1 relative z-10">
                      <span className="text-3xl">{branch.emoji}</span>
                    </div>

                    {/* Title & Description */}
                    <div className="col-span-6 md:col-span-5 relative z-10">
                      <h3 className="text-xl md:text-2xl font-light text-[var(--content-primary)] group-hover:text-[var(--accent)] transition-colors duration-500 tracking-tight">
                        {branch.title}
                      </h3>
                      <p className="text-sm text-[var(--content-muted)] font-light mt-1 line-clamp-1 hidden md:block">
                        {branch.description}
                      </p>
                    </div>

                    {/* Sub-branches */}
                    <div className="hidden md:flex col-span-3 gap-2 flex-wrap relative z-10">
                      {branch.subBranches.slice(0, 2).map((sub) => (
                        <span
                          key={sub}
                          className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light"
                        >
                          {sub}
                        </span>
                      ))}
                      {branch.subBranches.length > 2 && (
                        <span className="text-[10px] text-[var(--content-muted)]">
                          +{branch.subBranches.length - 2}
                        </span>
                      )}
                    </div>

                    {/* Acceso directo a Lecciones */}
                    <div className="col-span-4 md:col-span-2 flex items-center justify-end gap-3 relative z-10">
                      {branchPoints > 0 && (
                        <span className="hidden lg:block text-xs text-[var(--content-muted)] font-light">
                          {branchPoints} XP
                        </span>
                      )}
                      <Link
                        href={`/doforlove/${branch.id}/lessons`}
                        className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-300 whitespace-nowrap"
                      >
                        <span className="hidden sm:inline">Lecciones</span>
                        <ArrowUpRight size={11} />
                      </Link>
                    </div>

                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Set Skills — Exclusive section */}
      <section className="px-6 lg:px-12 py-8">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: jomorEase }}
          >
            <Link
              href="/doforlove/machines"
              className="group block py-10 border-y border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-all duration-500"
            >
              <div className="flex items-center justify-between gap-8">
                <div>
                  <span className="text-[10px] text-[var(--accent)] uppercase tracking-[0.14em] block mb-3 font-light">
                    Set Skills — Exclusivo
                  </span>
                  <h3 className="text-[clamp(1.5rem,3vw,2.5rem)] font-extralight text-[var(--content-primary)] tracking-tight group-hover:text-[var(--accent)] transition-colors duration-500">
                    Tutoriales de <span className="italic">Máquinas</span>
                  </h3>
                  <p className="text-sm text-[var(--content-muted)] font-light mt-3 max-w-md leading-relaxed">
                    MPC, SP-404, Roland 404, Akai Force, Maschine. Vídeos por nivel:
                    Toy, Writer, King y Legend. Boom Bap, Trap, Lo-Fi y más. El hardware
                    donde nació el sonido — dominado paso a paso.
                  </p>
                </div>
                <ArrowUpRight
                  size={28}
                  className="text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0"
                />
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Bottom Divider */}
      <section className="px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: jomorEase }}
            className="h-px bg-[var(--border-default)] origin-left"
          />
        </div>
      </section>

      {/* Money Brain AI Offer Modal */}
      <AgentOfferModal
        offer={offer}
        onDismiss={dismissOffer}
        onAccept={() => {
          acceptOffer()
          window.location.href = '/pricing'
        }}
      />
    </div>
  )
}
