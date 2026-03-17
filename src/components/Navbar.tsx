'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { List, X, ArrowRight, User } from '@phosphor-icons/react';
import { useUserProgress } from '@/lib/hooks/useUserProgress';
import { jomorEase } from '@/lib/motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const navLinks = [
  { href: '/doforlove',         label: 'Do It For Love' },
  { href: '/tools/bar-counter', label: 'Cereal Bars' },
  { href: '/tools/freestyle',   label: 'Freestyle Training' },
  { href: '/graffiti',          label: 'Graffiti Challenge' },
  { href: '/hiphop-heads',      label: 'Hip Hop Heads' },
  { href: '/blog',              label: 'Blog' },
  { href: '/leaderboard',       label: 'Ranking' },
  { href: '/games',             label: 'Juegos' },
];

export default function Navbar() {
  // Derived state: isOpen is true only when the stored pathname matches current pathname.
  // This auto-closes the menu on navigation without needing a setState-in-effect.
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const { totalPoints, currentRank, progressInfo, isPremium, isInTrial, trialDaysLeft, isLoading: progressLoading } = useUserProgress();
  const savedScrollY = useRef(0);

  const isOpen = openForPathname === pathname;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // iOS-compatible scroll lock: position:fixed preserves scroll position on iOS Safari
  useEffect(() => {
    if (!isOpen) return;
    savedScrollY.current = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY.current}px`;
    document.body.style.width = '100%';
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, savedScrollY.current);
    };
  }, [isOpen]);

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
        {/* Mobile: h-16 (64px), Tablet: h-[72px], Desktop: h-20 (80px) */}
        <div className="flex items-center justify-between h-16 sm:h-[72px] lg:h-20">
          {/* Logo - Responsive sizing */}
          <Link href="/" className="group flex-shrink-0">
            <span className="text-[var(--content-primary)] font-light tracking-[0.04em] text-[11px] sm:text-xs lg:text-sm uppercase transition-opacity duration-500 group-hover:opacity-60">
              Hip Hop <span className="text-[var(--accent)]">for Life</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[10px] xl:text-[11px] font-light uppercase tracking-[0.06em] xl:tracking-[0.08em] transition-colors duration-500 group whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--content-primary)]'
                      : 'text-[var(--content-secondary)] hover:text-[var(--content-primary)]'
                  }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-[var(--accent)] transition-all duration-500 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              )
            })}
          </div>

          {/* User Section (Desktop) - Hidden below lg */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            <ThemeToggle />
            {status === 'loading' ? (
              <div className="w-16 h-6 bg-[var(--surface-overlay)] rounded-full animate-pulse" />
            ) : session ? (
              <div className="flex items-center gap-3 xl:gap-4">
                {/* XP + rank progress */}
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
                {/* Trial / Premium badge */}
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
                <Link href="/profile" className="flex items-center gap-1.5 text-[10px] xl:text-[11px] text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors duration-500 font-light tracking-wide">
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
                <ArrowRight size={12} className="xl:hidden" /><ArrowRight size={14} className="hidden xl:block" />
              </Link>
            )}
          </div>

          {/* Mobile: Theme Toggle + Menu Button */}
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

      {/* Mobile Navigation - Full screen overlay */}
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
              {/* Navigation Links */}
              <div className="space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4, ease: jomorEase }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenForPathname(null)}
                      className="block py-3 sm:py-4 text-2xl sm:text-3xl md:text-4xl text-[var(--content-primary)] font-extralight tracking-tight hover:text-[var(--accent)] transition-colors duration-500"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile User Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05, duration: 0.4, ease: jomorEase }}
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
                        setOpenForPathname(null);
                        signOut({ callbackUrl: '/' });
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
  );
}
