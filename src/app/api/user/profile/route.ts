import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const { name, image } = await request.json()

    if (!name?.trim() && image === undefined) {
      return NextResponse.json({ error: 'Nada que actualizar' }, { status: 400 })
    }

    const updateData: Record<string, string> = {}
    if (name?.trim()) updateData.name = name.trim().slice(0, 50)
    if (image !== undefined) updateData.image = image?.trim() || ''

    const updated = await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
      select: { id: true, name: true, image: true },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
