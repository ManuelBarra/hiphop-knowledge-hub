import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// DELETE /api/auth/sessions/[id] — revoke a specific session
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params

  // Ensure the session belongs to the current user
  const loginSession = await prisma.userLoginSession.findUnique({
    where: { id },
    select: { userId: true, revokedAt: true },
  })

  if (!loginSession || loginSession.userId !== session.user.id) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  if (loginSession.revokedAt) {
    return NextResponse.json({ error: 'Already revoked' }, { status: 409 })
  }

  await prisma.userLoginSession.update({
    where: { id },
    data: { revokedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}
