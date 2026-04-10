import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { rateLimiters, getClientIdentifier, rateLimitResponse } from '@/lib/rate-limit'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        bio: true,
        instagram: true,
        location: true,
        isPremium: true,
        premiumExpiresAt: true,
        premiumSource: true,
        trialEndsAt: true,
        createdAt: true,
        artistProfile: {
          select: {
            stageName: true,
            bio: true,
            instagram: true,
            soundcloud: true,
            spotify: true,
            youtube: true,
            website: true,
            isVerified: true,
            avatarUrl: true,
          },
        },
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 })
    }

    const now = new Date()
    const isPaidPremium = user.isPremium && (!user.premiumExpiresAt || user.premiumExpiresAt > now)
    const isInTrial = !!(user.trialEndsAt && user.trialEndsAt > now)
    const isArtist = !!user.artistProfile
    const isPremium = isPaidPremium || isArtist || isInTrial

    return NextResponse.json({
      ...user,
      isPremium,
      isInTrial,
      isArtist,
    })
  } catch (error) {
    console.error('Error fetching profile:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'No autenticado' }, { status: 401 })
    }

    // Rate limiting - 10 por minuto
    const identifier = getClientIdentifier(request, session.user.id)
    const rateLimitResult = await rateLimiters.profileUpdate.check(`profile:${identifier}`)
    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult)
    }

    const body = await request.json()
    const { name, image, bio, instagram, location } = body

    const updateData: Record<string, string | null> = {}
    if (name !== undefined) updateData.name = name?.trim().slice(0, 50) || null
    if (image !== undefined) updateData.image = image?.trim() || null
    if (bio !== undefined) updateData.bio = bio?.trim().slice(0, 160) || null
    if (instagram !== undefined) {
      // Strip leading @ if present
      const handle = instagram?.trim().replace(/^@/, '') || null
      updateData.instagram = handle
    }
    if (location !== undefined) updateData.location = location?.trim().slice(0, 60) || null

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json({ error: 'Nada que actualizar' }, { status: 400 })
    }

    const updated = await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
      select: { id: true, name: true, image: true, bio: true, instagram: true, location: true },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}
