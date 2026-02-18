'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Circle,
  Beer,
  Zap,
  Users,
  ArrowUpRight,
  Clock,
  Star,
  Trophy,
  ArrowRight,
} from 'lucide-react'
import { jomorEase } from '@/lib/motion'

const games = [
  {
    id: 'pasapalabra',
    title: 'Pasapalabra Hip Hop',
    description: 'El clasico rosco adaptado a la cultura. Demuestra tu conocimiento de la A a la Z.',
    icon: Circle,
    players: '1 jugador',
    duration: '10-15 min',
    difficulty: 'Media',
    available: true,
  },
  {
    id: 'drinking',
    title: 'Drinking Game',
    description: 'Preguntas, retos y reglas para pasarla bien con tu crew. Bebe con responsabilidad.',
    icon: Beer,
    players: '2+ jugadores',
    duration: '30+ min',
    difficulty: 'Facil',
    available: true,
  },
  {
    id: 'battle',
    title: 'Battle Quiz',
    description: 'Compite contra otros jugadores en tiempo real. Quien sabe mas de Hip Hop?',
    icon: Zap,
    players: '2 jugadores',
    duration: '5-10 min',
    difficulty: 'Alta',
    available: false,
  },
  {
    id: 'trivia',
    title: 'Trivia por Equipos',
    description: 'Forma crews y compite en rondas tematicas. Perfecto para eventos.',
    icon: Users,
    players: '4+ jugadores',
    duration: '45+ min',
    difficulty: 'Variable',
    available: false,
  },
]

export default function GamesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-40 pb-24 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              Having Fun
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-white leading-[1.1] tracking-tight">
              Juegos{' '}
              <span className="italic text-[var(--accent)]">Hip Hop</span>
            </h1>
            <div className="mt-8 max-w-xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed">
                Pon a prueba tu conocimiento y pasa el rato con tu crew.
                Aprende mientras te diviertes.
              </p>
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

      {/* Game List */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto">
          <div className="divide-y divide-[var(--border-subtle)]">
            {games.map((game, index) => {
              const num = String(index + 1).padStart(2, '0')
              const content = (
                <div className={`group grid grid-cols-12 items-center gap-4 py-10 ${!game.available ? 'opacity-30' : ''}`}>
                  {/* Number */}
                  <div className="col-span-2 md:col-span-1">
                    <span className="text-sm text-[var(--content-muted)] font-light">{num}</span>
                  </div>

                  {/* Icon */}
                  <div className="col-span-2 md:col-span-1">
                    <game.icon className="w-6 h-6 text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-colors duration-500" />
                  </div>

                  {/* Title & Description */}
                  <div className="col-span-8 md:col-span-5">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl md:text-2xl font-light text-white group-hover:text-[var(--accent)] transition-colors duration-500 tracking-tight">
                        {game.title}
                      </h3>
                      {!game.available && (
                        <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                          Proximamente
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[var(--content-muted)] font-light mt-1 hidden md:block">
                      {game.description}
                    </p>
                  </div>

                  {/* Meta */}
                  <div className="hidden md:flex col-span-3 gap-4 items-center">
                    <span className="text-[10px] text-[var(--content-muted)] font-light flex items-center gap-1.5">
                      <Users className="w-3 h-3" /> {game.players}
                    </span>
                    <span className="text-[10px] text-[var(--content-muted)] font-light flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> {game.duration}
                    </span>
                    <span className="text-[10px] text-[var(--content-muted)] font-light flex items-center gap-1.5">
                      <Star className="w-3 h-3" /> {game.difficulty}
                    </span>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex col-span-2 justify-end">
                    {game.available && (
                      <ArrowUpRight className="w-5 h-5 text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </div>
                </div>
              )

              if (game.available) {
                return (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.5, ease: jomorEase }}
                  >
                    <Link href={`/games/${game.id}`}>{content}</Link>
                  </motion.div>
                )
              }

              return (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5, ease: jomorEase }}
                >
                  {content}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leaderboard CTA */}
      <section className="px-6 lg:px-12 pb-32">
        <div className="max-w-[90rem] mx-auto">
          <div className="py-16 border-y border-[var(--border-subtle)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
                  Competencia
                </span>
                <h2 className="text-[clamp(1.5rem,3vw,2.75rem)] font-extralight text-white tracking-tight mb-4">
                  Ranking{' '}
                  <span className="italic text-[var(--accent)]">Global</span>
                </h2>
                <p className="text-[var(--content-secondary)] font-light leading-relaxed">
                  Los mejores jugadores de la comunidad. Gana XP jugando y sube en el ranking.
                </p>
              </div>
              <div className="flex justify-start md:justify-end">
                <Link
                  href="/leaderboard"
                  className="group inline-flex items-center gap-3 text-sm font-light text-white border border-[var(--border-default)] rounded-full px-6 py-3 hover:bg-white hover:text-black transition-all duration-500"
                >
                  Ver ranking completo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-500" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
