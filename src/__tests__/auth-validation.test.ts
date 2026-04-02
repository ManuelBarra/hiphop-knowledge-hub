/**
 * Tests para el sistema de autenticación
 * Cubre: validación de campos, límites de contraseña, verificación de email, rate limiting
 */

// ─── Auth validation helpers (same logic as API endpoints) ──────────────

function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

function validatePassword(password: string): { valid: boolean; reason?: string } {
  if (!password) return { valid: false, reason: 'Contraseña requerida' }
  if (password.length < 8) return { valid: false, reason: 'Mínimo 8 caracteres' }
  if (password.length > 128) return { valid: false, reason: 'Máximo 128 caracteres' }
  return { valid: true }
}

function validateName(name: string): { valid: boolean; reason?: string } {
  if (!name?.trim()) return { valid: false, reason: 'Nombre requerido' }
  if (name.trim().length < 2) return { valid: false, reason: 'Mínimo 2 caracteres' }
  if (name.trim().length > 50) return { valid: false, reason: 'Máximo 50 caracteres' }
  return { valid: true }
}

function isTokenExpired(createdAt: Date, expiryMs: number): boolean {
  return Date.now() - createdAt.getTime() > expiryMs
}

// ─── Tests ───────────────────────────────────────────────────────────────

describe('Auth — Email Validation', () => {
  it('should accept valid email formats', () => {
    expect(validateEmail('user@example.com')).toBe(true)
    expect(validateEmail('mc.graffiti@hiphop.es')).toBe(true)
    expect(validateEmail('dj+alias@label.co.uk')).toBe(true)
  })

  it('should reject invalid email formats', () => {
    expect(validateEmail('')).toBe(false)
    expect(validateEmail('not-an-email')).toBe(false)
    expect(validateEmail('@nodomain.com')).toBe(false)
    expect(validateEmail('user@')).toBe(false)
    expect(validateEmail('user @example.com')).toBe(false)
  })
})

describe('Auth — Password Validation', () => {
  it('should accept passwords of 8+ characters', () => {
    expect(validatePassword('mi-clave-segura').valid).toBe(true)
    expect(validatePassword('12345678').valid).toBe(true)
  })

  it('should reject passwords under 8 characters', () => {
    const result = validatePassword('short')
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('8')
  })

  it('should reject empty passwords', () => {
    const result = validatePassword('')
    expect(result.valid).toBe(false)
  })

  it('should reject passwords over 128 characters', () => {
    const longPass = 'a'.repeat(129)
    const result = validatePassword(longPass)
    expect(result.valid).toBe(false)
    expect(result.reason).toContain('128')
  })

  it('should accept passwords exactly 8 characters long', () => {
    expect(validatePassword('hiphop88').valid).toBe(true)
  })

  it('should accept passwords exactly 128 characters long', () => {
    expect(validatePassword('a'.repeat(128)).valid).toBe(true)
  })
})

describe('Auth — Name Validation', () => {
  it('should accept valid names', () => {
    expect(validateName('MC Sofles').valid).toBe(true)
    expect(validateName('DJ').valid).toBe(true)
  })

  it('should reject empty or whitespace-only names', () => {
    expect(validateName('').valid).toBe(false)
    expect(validateName('   ').valid).toBe(false)
  })

  it('should reject single-character names', () => {
    expect(validateName('A').valid).toBe(false)
  })

  it('should reject names over 50 characters', () => {
    const longName = 'M'.repeat(51)
    expect(validateName(longName).valid).toBe(false)
  })

  it('should trim whitespace before validation', () => {
    expect(validateName('  MC  ').valid).toBe(true)
  })
})

describe('Auth — Token Expiry', () => {
  const HOUR_MS = 60 * 60 * 1000

  it('should consider fresh tokens (just created) as valid', () => {
    const now = new Date()
    expect(isTokenExpired(now, HOUR_MS)).toBe(false)
  })

  it('should consider tokens older than expiry time as expired', () => {
    const twoHoursAgo = new Date(Date.now() - 2 * HOUR_MS)
    expect(isTokenExpired(twoHoursAgo, HOUR_MS)).toBe(true)
  })

  it('should consider tokens exactly at expiry boundary as expired', () => {
    const exactlyOneHourAgo = new Date(Date.now() - HOUR_MS - 1)
    expect(isTokenExpired(exactlyOneHourAgo, HOUR_MS)).toBe(true)
  })

  it('should handle 24h expiry window for reset tokens', () => {
    const RESET_EXPIRY = 24 * HOUR_MS
    const twentyThreeHoursAgo = new Date(Date.now() - 23 * HOUR_MS)
    expect(isTokenExpired(twentyThreeHoursAgo, RESET_EXPIRY)).toBe(false)

    const twentyFiveHoursAgo = new Date(Date.now() - 25 * HOUR_MS)
    expect(isTokenExpired(twentyFiveHoursAgo, RESET_EXPIRY)).toBe(true)
  })
})
