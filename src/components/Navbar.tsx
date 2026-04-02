'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { List, X, ArrowRight, User, CaretDown } from '@phosphor-icons/react';
import { useUserProgress } from '@/lib/hooks/useUserProgress';
import { jomorEase } from '@/lib/motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

// ─────────────────────────────────────────────────
// NAV CONFIG
// ─────────────────────────────────────────────────

interface NavItem {
  href: string
  label: string
  badge?: string
  dividerAfter?: true
}

interface NavGroup {
  key: string
  label: string
  items: NavItem[]
}

type NavEntry =
  | { type: 'link'; href: string; label: string }
  | { type: 'group'; group: NavGroup }

const NAV: NavEntry[] = [
  {
    type: 'group',
    group: {
      key: 'doforlove',
      label: 'Do It For Love',
      items: [
        { href: '/doforlove',             label: 'Ver todo', dividerAfter: true },
        { href: '/doforlove/mcing',       label: '🎤  MCing' },
        { href: '/doforlove/djing',       label: '🎧  DJing' },
        { href: '/doforlove/breaking',    label: '🕺  Breaking' },
        { href: '/doforlove/graffiti',    label: '🎨  Graffiti' },
        { href: '/doforlove/knowledge',   label: '📚  Conocimiento' },
        { href: '/doforlove/production',  label: '🎹  Producción' },
      ],
    },
  },
  {
    type: 'group',
    group: {
      key: 'skills',
      label: 'Set Skills',
      items: [
        { href: '/tools/bar-counter', label: 'Cereal Bars' },
        { href: '/tools/freestyle',   label: 'Freestyle Trainer' },
        { href: '/tools/machines',    label: 'Máquinas' },
        { href: '/graffiti',          label: 'Graffiti Canvas' },
      ],
    },
  },
  {
    type: 'group',
    group: {
      key: 'discover',
      label: 'Descubre',
      items: [
        { href: '/hiphop-heads', label: 'Hip Hop Heads', badge: '★' },
        { href: '/blog',         label: 'Blog' },
        { href: '/resources',    label: 'Recursos' },
        { href: '/sello',        label: 'Sello' },
      ],
    },
  },
  {
    type: 'group',
    group: {
      key: 'community',
      label: 'Comunidad',
      items: [
        { href: '/leaderboard', label: 'Ranking' },
        { href: '/crews',       label: 'Crews' },
        { href: '/games',       label: 'Juegos' },
      ],
    },
  },
]

// ─────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────

function isLinkActive(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(href + '/')
}

function isGroupActive(group: NavGroup, pathname: string) {
  return group.items.some((item) => isLinkActive(item.href, pathname))
}

const BASE_LINK_CLASS =
  'relative text-[10px] xl:text-[11px] font-light uppercase tracking-[0.06em] xl:tracking-[0.08em] transition-colors duration-500 whitespace-nowrap'

// ─────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────

export default function Navbar() {
  const [openForPathname, setOpenForPathname] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [openMobileGroups, setOpenMobileGroups] = useState<Set<string>>(new Set())

  const { data: session, status } = useSession()
  const pathname = usePathname()
  const { totalPoints, currentRank, progressInfo, isPremium, isInTrial, trialDaysLeft, isLoading: progressLoading } = useUserProgress()
  const savedScrollY = useRef(0)
  const desktopNavRef = useRef<HTMLDivElement>(null)

  const isOpen = openForPathname === pathname

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // iOS-compatible scroll lock
  useEffect(() => {
    if (!isOpen) return
    savedScrollY.current = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY.current}px`
    document.body.style.width = '100%'
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      window.scrollTo(0, savedScrollY.current)
    }
  }, [isOpen])

  // Derive active mobile groups — auto-collapse when menu is closed
  const activeMobileGroups = isOpen ? openMobileGroups : new Set<string>()

  // Click outside + Escape to close desktop dropdown
  useEffect(() => {
    if (!openGroup) return
    const handleClick = (e: MouseEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(e.target as Node)) {
        setOpenGroup(null)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenGroup(null)
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [openGroup])

  const toggleGroup = (key: string) =>
    setOpenGroup((prev) => (prev === key ? null : key))

  const toggleMobileGroup = (key: string) =>
    setOpenMobileGroups((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isOpen
          ? 'bg-[var(--surface-base)] border-b border-[var(--border-subtle)]/60'
          : scrolled
          ? 'bg-[var(--surface-base)]/95 backdrop-blur-lg border-b border-[var(--border-subtle)]/60 shadow-[0_1px_0_0_rgba(255,255,255,0.03)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-[72px] lg:h-20">

          {/* Logo */}
          <Link href="/" className="group flex-shrink-0">
            <span className="text-[var(--content-primary)] font-light tracking-[0.04em] text-[11px] sm:text-xs lg:text-sm uppercase transition-opacity duration-500 group-hover:opacity-60">
              Hip Hop <span className="text-[var(--accent)]">for Life</span>
            </span>
          </Link>

          {/* ── Desktop Navigation ── */}
          <div ref={desktopNavRef} className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV.map((entry) => {
              if (entry.type === 'link') {
                const active = isLinkActive(entry.href, pathname)
                return (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    className={`${BASE_LINK_CLASS} group ${
                      active
                        ? 'text-[var(--content-primary)]'
                        : 'text-[var(--content-secondary)] hover:text-[var(--content-primary)]'
                    }`}
                  >
                    {entry.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-[var(--accent)] transition-all duration-500 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              }

              // Group with dropdown
              const { group } = entry
              const active = isGroupActive(group, pathname)
              const isDropdownOpen = openGroup === group.key

              return (
                <div key={group.key} className="relative">
                  <button
                    onClick={() => toggleGroup(group.key)}
                    className={`${BASE_LINK_CLASS} group flex items-center gap-1 ${
                      active
                        ? 'text-[var(--content-primary)]'
                        : 'text-[var(--content-secondary)] hover:text-[var(--content-primary)]'
                    }`}
                  >
                    {group.label}
                    <CaretDown
                      size={8}
                      weight="bold"
                      className={`flex-shrink-0 transition-transform duration-300 ${
                        isDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-[var(--accent)] transition-all duration-500 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: jomorEase }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 z-50"
                      >
                        <div className="bg-[var(--surface-base)] border border-[var(--border-subtle)] rounded-xl shadow-lg overflow-hidden min-w-[200px]">
                          {group.items.map((item) => {
                            const itemActive = isLinkActive(item.href, pathname)
                            return (
                              <div key={item.href}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenGroup(null)}
                                  className={`flex items-center justify-between px-5 py-3 text-[10px] xl:text-[11px] font-light uppercase tracking-[0.06em] xl:tracking-[0.08em] transition-colors duration-200 whitespace-nowrap ${
                                    itemActive
                                      ? 'text-[var(--content-primary)] bg-[var(--surface-raised)]'
                                      : 'text-[var(--content-secondary)] hover:text-[var(--content-primary)] hover:bg-[var(--surface-raised)]'
                                  }`}
                                >
                                  {item.label}
                                  {item.badge && (
                                    <span className="ml-2 text-[var(--accent)] text-[9px] leading-none">
                                      {item.badge}
                                    </span>
                                  )}
                                </Link>
                                {item.dividerAfter && (
                                  <div className="h-px bg-[var(--border-subtle)] mx-3" />
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* ── User Section (Desktop) ── */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            <ThemeToggle />
            {status === 'loading' ? (
              <div className="w-16 h-6 bg-[var(--surface-overlay)] rounded-full animate-pulse" />
            ) : session ? (
              <div className="flex items-center gap-3 xl:gap-4">
                <Link href="/profile" className="flex flex-col items-end gap-0.5 group">
                  <span className="text-[10px] xl:text-[11px] text-[var(--content-secondary)] group-hover:text-[var(--content-primary)] transition-colors duration-500 font-light tracking-wide uppercase">
                    {progressLoading ? '···' : `${currentRank.badge} ${totalPoints} XP`}
                  </span>
                  {!progressLoading && progressInfo.nextRank && (
                    <span className="text-[9px] text-[var(--content-muted)] font-light tracking-wide">
                      {progressInfo.pointsToNext} XP → {progressInfo.nextRank.name}
                    </span>
                  )}
                </Link>
                <span className="text-[var(--border-default)]">|</span>
                {!progressLoading && isInTrial && (
                  <>
                    <Link href="/pricing" className="text-[10px] xl:text-[11px] text-[var(--accent)] hover:opacity-70 transition-opacity font-light tracking-wide">
                      Trial · {trialDaysLeft}d
                    </Link>
                    <span className="text-[var(--border-default)]">|</span>
                  </>
                )}
                {!progressLoading && isPremium && !isInTrial && (
                  <>
                    <span className="text-[10px] xl:text-[11px] text-[var(--accent)] font-light tracking-wide">
                      👑 Premium
                    </span>
                    <span className="text-[var(--border-default)]">|</span>
                  </>
                )}
                <Link
                  href="/profile"
                  className="flex items-center gap-1.5 text-[10px] xl:text-[11px] text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-500 font-light tracking-wide"
                >
                  <User size={12} />
                  <span className="max-w-[100px] truncate">
                    {session.user?.name || session.user?.email?.split('@')[0]}
                  </span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-[10px] xl:text-[11px] text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 font-light tracking-wide uppercase"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="flex items-center gap-2 text-[10px] xl:text-[11px] text-[var(--content-primary)] font-light tracking-[0.08em] xl:tracking-[0.1em] uppercase hover:opacity-60 transition-opacity duration-500"
              >
                Iniciar Sesion
                <ArrowRight size={12} className="xl:hidden" />
                <ArrowRight size={14} className="hidden xl:block" />
              </Link>
            )}
          </div>

          {/* ── Mobile: Theme Toggle + Menu Button ── */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpenForPathname(isOpen ? null : pathname)}
              className="p-2 -mr-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-500"
              aria-label={isOpen ? 'Cerrar menu' : 'Abrir menu'}
            >
              {isOpen ? <X size={20} className="sm:hidden" /> : <List size={20} className="sm:hidden" />}
              {isOpen ? <X size={24} className="hidden sm:block" /> : <List size={24} className="hidden sm:block" />}
            </motion.button>
          </div>

        </div>
      </div>

      {/* ── Mobile Navigation — Full screen overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: jomorEase }}
            className="lg:hidden fixed inset-0 top-16 sm:top-[72px] bg-[var(--surface-base)] z-40 overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-8 sm:py-12 min-h-full flex flex-col">

              {/* Navigation entries */}
              <div className="space-y-1">
                {NAV.map((entry, index) => {
                  if (entry.type === 'link') {
                    const active = isLinkActive(entry.href, pathname)
                    return (
                      <motion.div
                        key={entry.href}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.4, ease: jomorEase }}
                      >
                        <Link
                          href={entry.href}
                          onClick={() => setOpenForPathname(null)}
                          className={`block py-3 sm:py-4 text-2xl sm:text-3xl md:text-4xl font-extralight tracking-tight transition-colors duration-500 ${
                            active
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--content-primary)] hover:text-[var(--accent)]'
                          }`}
                        >
                          {entry.label}
                        </Link>
                      </motion.div>
                    )
                  }

                  // Group — expandable
                  const { group } = entry
                  const isExpanded = activeMobileGroups.has(group.key)
                  const active = isGroupActive(group, pathname)

                  return (
                    <motion.div
                      key={group.key}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4, ease: jomorEase }}
                    >
                      <button
                        onClick={() => toggleMobileGroup(group.key)}
                        className={`w-full flex items-center justify-between py-3 sm:py-4 text-2xl sm:text-3xl md:text-4xl font-extralight tracking-tight transition-colors duration-500 ${
                          active
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--content-primary)] hover:text-[var(--accent)]'
                        }`}
                      >
                        {group.label}
                        <CaretDown
                          size={18}
                          className={`flex-shrink-0 text-[var(--content-muted)] transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: jomorEase }}
                            style={{ overflow: 'hidden' }}
                          >
                            <div className="pl-4 pb-3 space-y-1 border-l border-[var(--border-subtle)] ml-1">
                              {group.items.map((item) => {
                                const itemActive = isLinkActive(item.href, pathname)
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpenForPathname(null)}
                                    className={`flex items-center gap-2 py-2 text-lg sm:text-xl font-light transition-colors duration-300 ${
                                      itemActive
                                        ? 'text-[var(--accent)]'
                                        : 'text-[var(--content-secondary)] hover:text-[var(--accent)]'
                                    }`}
                                  >
                                    {item.label}
                                    {item.badge && (
                                      <span className="text-[var(--accent)] text-xs leading-none">
                                        {item.badge}
                                      </span>
                                    )}
                                  </Link>
                                )
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </div>

              {/* Mobile User Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV.length * 0.05, duration: 0.4, ease: jomorEase }}
                className="pt-6 sm:pt-8 mt-auto border-t border-[var(--border-subtle)]"
              >
                {session ? (
                  <div className="space-y-3 sm:space-y-4">
                    <Link
                      href="/profile"
                      onClick={() => setOpenForPathname(null)}
                      className="block"
                    >
                      <span className="text-[var(--content-primary)] font-light text-base sm:text-lg flex items-center gap-2">
                        <User size={16} />
                        {session.user?.name || session.user?.email?.split('@')[0]}
                      </span>
                      <span className="block text-xs sm:text-sm text-[var(--content-muted)] font-light mt-1">
                        {currentRank.badge} {currentRank.name} &middot; {totalPoints} XP
                        {progressInfo.nextRank && ` · ${progressInfo.pointsToNext} XP to ${progressInfo.nextRank.name}`}
                      </span>
                    </Link>
                    {isInTrial && (
                      <Link
                        href="/pricing"
                        onClick={() => setOpenForPathname(null)}
                        className="block text-xs sm:text-sm text-[var(--accent)] font-light"
                      >
                        Trial gratuito &middot; {trialDaysLeft} {trialDaysLeft === 1 ? 'día' : 'días'} restantes → Activar Premium
                      </Link>
                    )}
                    {isPremium && !isInTrial && (
                      <span className="block text-xs sm:text-sm text-[var(--accent)] font-light">
                        👑 Premium activo
                      </span>
                    )}
                    {!isInTrial && !isPremium && (
                      <Link
                        href="/pricing"
                        onClick={() => setOpenForPathname(null)}
                        className="block text-xs sm:text-sm text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 font-light"
                      >
                        Planes Premium
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        setOpenForPathname(null)
                        signOut({ callbackUrl: '/' })
                      }}
                      className="text-xs sm:text-sm text-[var(--content-muted)] hover:text-[var(--content-primary)] transition-colors duration-500 font-light"
                    >
                      Cerrar sesion
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setOpenForPathname(null)}
                    className="flex items-center gap-2 text-[var(--content-primary)] font-light text-base sm:text-lg"
                  >
                    Iniciar Sesion
                    <ArrowRight size={16} />
                  </Link>
                )}
              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
