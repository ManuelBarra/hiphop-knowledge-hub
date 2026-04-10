import 'next-auth'
import 'next-auth/jwt'

declare module 'next-auth' {
  interface User {
    role?: string
    isPremium?: boolean
    isArtist?: boolean
    _device?: string
    _ip?: string | null
  }

  interface Session {
    user: {
      id: string
      role: string
      isPremium: boolean
      isArtist: boolean
      sessionId?: string
      name?: string | null
      email?: string | null
      image?: string | null
    }
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    role: string
    isPremium: boolean
    isArtist: boolean
    premiumCheckedAt: number
    sessionId?: string
  }
}
