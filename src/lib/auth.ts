import NextAuth from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import Google from 'next-auth/providers/google'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { rateLimiters, getClientIdentifier } from './rate-limit'
import { authConfig } from '@/auth.config'
import type { Provider } from 'next-auth/providers'

const SALT_ROUNDS = 12

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Build providers array dynamically
const providers: Provider[] = []

// Only add Google if credentials are configured
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  )
}

// Always add Credentials provider
providers.push(
  Credentials({
    name: 'credentials',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
    },
    async authorize(credentials, request) {
      if (!credentials?.email || !credentials?.password) {
        return null
      }

      // Rate limit: 5 login attempts per minute per IP
      if (request) {
        const identifier = getClientIdentifier(request as Request)
        const rl = await rateLimiters.auth.check(`login:${identifier}`)
        if (!rl.success) return null
      }

      const email = credentials.email as string
      const password = credentials.password as string

      // Find user by email
      const user = await prisma.user.findUnique({
        where: { email },
      })

      if (!user) {
        // User not found - return null (will show "Invalid credentials")
        return null
      }

      // If user exists but has no password (e.g., signed up via OAuth)
      if (!user.password) {
        throw new Error('use_google')
      }

      // Verify password
      const isValid = await verifyPassword(password, user.password)
      if (!isValid) return null

      // Block unverified accounts
      if (!user.emailVerified) {
        throw new Error('email_not_verified')
      }

      const artistProfile = await prisma.artist.findUnique({
        where: { userId: user.id },
        select: { id: true },
      })

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        image: user.image,
        role: user.role,
        isPremium: user.isPremium,
        isArtist: !!artistProfile,
      }
    },
  })
)

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers,
  session: {
    strategy: 'jwt',
  },
  // Trust the host header from Vercel
  trustHost: true,
  callbacks: {
    async signIn({ account, profile }) {
      // When signing in with Google, check if the email already has a credentials account.
      // PrismaAdapter would throw OAuthAccountNotLinked — catch it early with a clear redirect.
      if (account?.provider === 'google' && profile?.email) {
        const existing = await prisma.user.findUnique({
          where: { email: profile.email },
          select: { password: true },
        })
        if (existing?.password) {
          // Has credentials account — block Google sign-in and redirect with error
          return `/auth/login?error=use_credentials`
        }
      }
      return true
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id ?? ''
        token.role = (user as { role?: string }).role ?? 'user'
        token.isPremium = (user as { isPremium?: boolean }).isPremium ?? false
        token.isArtist = (user as { isArtist?: boolean }).isArtist ?? false
        token.premiumCheckedAt = Date.now()
      }

      // Refresh isPremium and isArtist from DB every 15 minutes
      const FIFTEEN_MINUTES = 15 * 60 * 1000
      if (token.id && Date.now() - (token.premiumCheckedAt ?? 0) > FIFTEEN_MINUTES) {
        const [dbUser, artistProfile] = await Promise.all([
          prisma.user.findUnique({
            where: { id: token.id },
            select: { isPremium: true },
          }),
          prisma.artist.findUnique({
            where: { userId: token.id },
            select: { id: true },
          }),
        ])
        if (dbUser) {
          token.isPremium = dbUser.isPremium
          token.isArtist = !!artistProfile
          token.premiumCheckedAt = Date.now()
        }
      }

      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id
        session.user.role = token.role ?? 'user'
        session.user.isPremium = token.isPremium ?? false
        session.user.isArtist = token.isArtist ?? false
      }
      return session
    },
  },
  events: {
    // Fires when NextAuth/PrismaAdapter creates a new user (OAuth flows only).
    // Credentials users are created in /api/auth/register which handles initialization.
    // upsert makes this safe for both paths.
    async createUser({ user }) {
      if (!user.id) return

      await prisma.$transaction([
        prisma.user.update({
          where: { id: user.id },
          data: { trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
        }),
        prisma.userProgress.upsert({
          where: { userId: user.id },
          create: {
            userId: user.id,
            totalPoints: 0,
            currentStreak: 0,
            branches: {
              create: [
                { branchId: 'mcing', points: 0 },
                { branchId: 'djing', points: 0 },
                { branchId: 'breaking', points: 0 },
                { branchId: 'graffiti', points: 0 },
                { branchId: 'knowledge', points: 0 },
                { branchId: 'production', points: 0 },
              ],
            },
          },
          update: {},
        }),
      ])
    },
  },
})
