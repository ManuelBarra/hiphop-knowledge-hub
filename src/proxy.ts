import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

// Features fuera de alcance para el lanzamiento — código intacto, solo
// la ruta queda inaccesible. Quitar de aquí para reactivar.
const HIDDEN_PREFIXES = ['/graffiti', '/tools/freestyle', '/hiphop-heads', '/crews']

export default auth((req) => {
  const session = req.auth
  const { pathname } = req.nextUrl
  const isApiRoute = pathname.startsWith('/api/admin')

  const isHidden = HIDDEN_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
  if (isHidden) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  if (!session?.user) {
    if (isApiRoute) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }
    const loginUrl = new URL('/auth/login', req.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (session.user.role !== 'admin') {
    if (isApiRoute) {
      return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
    }
    return NextResponse.redirect(new URL('/', req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/graffiti',
    '/graffiti/:path*',
    '/tools/freestyle',
    '/tools/freestyle/:path*',
    '/hiphop-heads',
    '/hiphop-heads/:path*',
    '/crews',
    '/crews/:path*',
  ],
}
