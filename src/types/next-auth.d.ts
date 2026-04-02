import 'next-auth'
import 'next-auth/jwt'

declare module 'next-auth' {
  interface User {
    role?: string
    isPremium?: boolean
    isArtist?: boolean
  }

  interface Session {
    user: {
      id: string
      role: string
      isPremium: boolean
      isArtist: boolean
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
  }
}
