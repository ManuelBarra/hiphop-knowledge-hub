/**
 * Edge-compatible NextAuth config (no Prisma, no Node.js-only modules).
 * Used exclusively by middleware.ts to verify JWT tokens at the edge.
 * The full config with PrismaAdapter lives in src/lib/auth.ts.
 */
import type { NextAuthConfig } from 'next-auth'

// Routes that require the user to be logged in
const PROTECTED_ROUTES = [
  '/doforlove',
  '/profile',
  '/graffiti/create',
  '/hiphop-heads',
  '/tools',
  '/games',
  '/crews',
  '/leaderboard',
  '/artist',
  '/sello',
  '/resources',
]

// Routes that require admin role
const ADMIN_ROUTES = ['/admin']

// Routes that should redirect to /doforlove if already authenticated
const AUTH_ROUTES = ['/auth/login', '/auth/register', '/auth/reset-password']

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/auth/login',
  },
  providers: [], // Providers are configured in src/lib/auth.ts
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const role = (auth?.user as { role?: string })?.role
      const path = nextUrl.pathname

      // Admin routes: must be admin
      if (ADMIN_ROUTES.some(r => path.startsWith(r))) {
        if (!isLoggedIn) return Response.redirect(new URL('/auth/login?callbackUrl=' + encodeURIComponent(path), nextUrl))
        if (role !== 'admin') return Response.redirect(new URL('/', nextUrl))
        return true
      }

      // Protected routes: must be logged in
      if (PROTECTED_ROUTES.some(r => path.startsWith(r))) {
        if (!isLoggedIn) return Response.redirect(new URL('/auth/login?callbackUrl=' + encodeURIComponent(path), nextUrl))
        return true
      }

      // Auth routes: redirect to /doforlove if already logged in
      if (AUTH_ROUTES.some(r => path.startsWith(r))) {
        if (isLoggedIn) return Response.redirect(new URL('/doforlove', nextUrl))
        return true
      }

      // Public routes: always allow
      return true
    },
  },
}
