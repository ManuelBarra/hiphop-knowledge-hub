'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import { useUserProgress } from '@/lib/hooks/useUserProgress';
import { jomorEase } from '@/lib/motion';

const navLinks = [
  { href: '/doforlove', label: 'Do for Love' },
  { href: '/blog', label: 'Blog' },
  { href: '/resources', label: 'Recursos' },
  { href: '/games', label: 'Juegos' },
  { href: '/graffiti', label: 'Graffiti Wall' },
  { href: '/leaderboard', label: 'Ranking' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: session, status } = useSession();
  const { totalPoints, currentRank, isLoading: progressLoading } = useUserProgress();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-[var(--surface-base)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Mobile: h-16 (64px), Tablet: h-[72px], Desktop: h-20 (80px) */}
        <div className="flex items-center justify-between h-16 sm:h-[72px] lg:h-20">
          {/* Logo - Responsive sizing */}
          <Link href="/" className="group flex-shrink-0">
            <span className="text-white font-light tracking-[0.04em] text-[11px] sm:text-xs lg:text-sm uppercase transition-opacity duration-500 group-hover:opacity-60">
              Hip Hop <span className="text-[var(--accent)]">for Life</span>
            </span>
          </Link>

          {/* Desktop Navigation - Hidden below lg (1024px) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[var(--content-secondary)] hover:text-white text-[10px] xl:text-[11px] font-light uppercase tracking-[0.08em] xl:tracking-[0.1em] transition-colors duration-500 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-500" />
              </Link>
            ))}
          </div>

          {/* User Section (Desktop) - Hidden below lg */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {status === 'loading' ? (
              <div className="w-16 h-6 bg-[var(--surface-overlay)] rounded-full animate-pulse" />
            ) : session ? (
              <div className="flex items-center gap-3 xl:gap-4">
                <Link href="/doforlove">
                  <span className="text-[10px] xl:text-[11px] text-[var(--content-secondary)] hover:text-white transition-colors duration-500 font-light tracking-wide uppercase">
                    {progressLoading ? '...' : `${currentRank.badge} ${totalPoints} XP`}
                  </span>
                </Link>
                <span className="text-[var(--border-default)]">|</span>
                <Link href="/profile" className="flex items-center gap-1.5 text-[10px] xl:text-[11px] text-[var(--content-secondary)] hover:text-white transition-colors duration-500 font-light tracking-wide">
                  <User className="w-3 h-3" />
                  <span className="max-w-[100px] truncate">
                    {session.user?.name || session.user?.email?.split('@')[0]}
                  </span>
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="text-[10px] xl:text-[11px] text-[var(--content-muted)] hover:text-white transition-colors duration-500 font-light tracking-wide uppercase"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link
                href="/auth/login"
                className="flex items-center gap-2 text-[10px] xl:text-[11px] text-white font-light tracking-[0.08em] xl:tracking-[0.1em] uppercase hover:opacity-60 transition-opacity duration-500"
              >
                Iniciar Sesion
                <ArrowRight className="w-3 h-3 xl:w-3.5 xl:h-3.5" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button - Visible below lg */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 -mr-2 text-[var(--content-secondary)] hover:text-white transition-colors duration-500"
            aria-label={isOpen ? 'Cerrar menu' : 'Abrir menu'}
          >
            {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </motion.button>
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
                      onClick={() => setIsOpen(false)}
                      className="block py-3 sm:py-4 text-2xl sm:text-3xl md:text-4xl text-white font-extralight tracking-tight hover:text-[var(--accent)] transition-colors duration-500"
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
                className="pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[var(--border-subtle)] mt-auto"
              >
                {session ? (
                  <div className="space-y-3 sm:space-y-4">
                    <Link
                      href="/profile"
                      onClick={() => setIsOpen(false)}
                      className="block"
                    >
                      <span className="text-white font-light text-base sm:text-lg flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {session.user?.name || session.user?.email?.split('@')[0]}
                      </span>
                      <span className="block text-xs sm:text-sm text-[var(--content-muted)] font-light mt-1">
                        {currentRank.badge} {currentRank.name} &middot; {totalPoints} XP
                      </span>
                    </Link>
                    <Link
                      href="/pricing"
                      onClick={() => setIsOpen(false)}
                      className="block text-xs sm:text-sm text-[var(--accent)] hover:text-white transition-colors duration-500 font-light"
                    >
                      Planes Premium
                    </Link>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        signOut({ callbackUrl: '/' });
                      }}
                      className="text-xs sm:text-sm text-[var(--content-muted)] hover:text-white transition-colors duration-500 font-light"
                    >
                      Cerrar sesion
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 text-white font-light text-base sm:text-lg"
                  >
                    Iniciar Sesion
                    <ArrowRight className="w-4 h-4" />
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
