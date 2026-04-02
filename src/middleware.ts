import NextAuth from 'next-auth'
import { authConfig } from './auth.config'

export const { auth: middleware } = NextAuth(authConfig)

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - public folder (sw.js, manifest, images, videos, etc.)
     * - api routes (handled by their own auth checks)
     */
    '/((?!_next/static|_next/image|favicon.ico|public|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|mp3|pdf|woff|woff2)$).*)',
  ],
}
