// Admin utilities - Hip Hop Knowledge Hub
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'

export const VALID_BRANCHES = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production'] as const
export type ValidBranch = typeof VALID_BRANCHES[number]

export function isValidBranch(id: string): id is ValidBranch {
  return (VALID_BRANCHES as readonly string[]).includes(id)
}

/**
 * Shared admin session check for API routes.
 * Returns null if not authenticated (→ caller sends 401)
 * Returns the session + adminEmail if user is admin.
 * Returns 'forbidden' string if authenticated but not admin (→ caller sends 403).
 */
export async function getAdminSession() {
  const session = await auth()
  if (!session?.user?.id) return null

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, email: true },
  })

  if (user?.role !== 'admin') return 'forbidden' as const
  return { ...session, adminEmail: user.email ?? session.user.email ?? '' }
}

/** Helper to call in API routes after getAdminSession */
export function adminSessionGuard(session: Awaited<ReturnType<typeof getAdminSession>>) {
  if (session === null) return { error: 'No autorizado', status: 401 } as const
  if (session === 'forbidden') return { error: 'Acceso denegado', status: 403 } as const
  return null
}

export async function isAdmin(): Promise<boolean> {
  const session = await auth()

  if (!session?.user?.id) return false

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true }
  })

  return user?.role === 'admin'
}

export async function requireAdmin() {
  const session = await auth()

  if (!session?.user?.id) {
    redirect('/auth/login')
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, name: true, email: true }
  })

  if (user?.role !== 'admin') {
    redirect('/')
  }

  return { session, user }
}

export async function logAdminAction(
  adminId: string,
  adminEmail: string,
  action: string,
  targetType: string,
  targetId?: string,
  details?: Record<string, unknown>
) {
  try {
    await prisma.adminAuditLog.create({
      data: {
        adminId,
        adminEmail,
        action,
        targetType,
        targetId,
        details: details ? JSON.stringify(details) : null,
      }
    })
  } catch (error) {
    // Non-blocking: audit log failure shouldn't break the action
    console.error('Failed to write audit log:', error)
  }
}
