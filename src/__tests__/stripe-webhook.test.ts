/**
 * Tests para el sistema de Stripe Webhooks
 * Cubre: cálculo de fechas de expiración, lógica de renovación, cancelación
 */

// ─── Helpers que replica la lógica del webhook ────────────────────────────

const YEAR_MS = 365 * 24 * 60 * 60 * 1000

function calcPremiumExpiry(from: Date = new Date()): Date {
  return new Date(from.getTime() + YEAR_MS)
}

function isPremiumActive(expiresAt: Date | null): boolean {
  if (!expiresAt) return false
  return expiresAt.getTime() > Date.now()
}

function calcRenewalExpiry(currentExpiry: Date, now: Date = new Date()): Date {
  // Renewal extends from NOW (not from current expiry, like Stripe does)
  return new Date(now.getTime() + YEAR_MS)
}

function shouldRevokeAccess(subscriptionStatus: string): boolean {
  return ['canceled', 'unpaid', 'past_due'].includes(subscriptionStatus)
}

// ─── Tests ────────────────────────────────────────────────────────────────

describe('Stripe Webhook — Premium Expiry Calculation', () => {
  it('should set expiry ~1 year from now', () => {
    const before = new Date()
    const expiry = calcPremiumExpiry()
    const after = new Date()

    // Should be roughly 1 year from now
    const expectedMin = before.getTime() + YEAR_MS
    const expectedMax = after.getTime() + YEAR_MS

    expect(expiry.getTime()).toBeGreaterThanOrEqual(expectedMin)
    expect(expiry.getTime()).toBeLessThanOrEqual(expectedMax)
  })

  it('should set expiry exactly 365 days from given date', () => {
    const from = new Date('2026-01-01T00:00:00Z')
    const expiry = calcPremiumExpiry(from)
    const expected = new Date('2027-01-01T00:00:00Z')
    expect(expiry.getTime()).toBe(expected.getTime())
  })
})

describe('Stripe Webhook — Premium Status Check', () => {
  it('should return true for active premium (expiry in future)', () => {
    const futureExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    expect(isPremiumActive(futureExpiry)).toBe(true)
  })

  it('should return false for expired premium', () => {
    const pastExpiry = new Date(Date.now() - 1000) // 1 second ago
    expect(isPremiumActive(pastExpiry)).toBe(false)
  })

  it('should return false when expiresAt is null', () => {
    expect(isPremiumActive(null)).toBe(false)
  })

  it('should handle exact expiry boundary (just expired)', () => {
    const justExpired = new Date(Date.now() - 1)
    expect(isPremiumActive(justExpired)).toBe(false)
  })
})

describe('Stripe Webhook — Renewal Logic', () => {
  it('should extend premium by 1 year from renewal date, not from old expiry', () => {
    const now = new Date('2026-06-01T00:00:00Z')
    const oldExpiry = new Date('2026-05-15T00:00:00Z') // already expired
    const renewed = calcRenewalExpiry(oldExpiry, now)

    // Should be 1 year from now, not from old expiry
    const expectedExpiry = new Date('2027-06-01T00:00:00Z')
    expect(renewed.getTime()).toBe(expectedExpiry.getTime())
  })

  it('should give a full year even if renewing mid-cycle', () => {
    const now = new Date('2026-08-15T00:00:00Z')
    const oldExpiry = new Date('2026-09-01T00:00:00Z') // not yet expired
    const renewed = calcRenewalExpiry(oldExpiry, now)

    // Should be ~1 year ahead of now
    const diff = renewed.getTime() - now.getTime()
    expect(diff).toBe(YEAR_MS)
  })
})

describe('Stripe Webhook — Subscription Cancellation', () => {
  it('should revoke access for canceled subscriptions', () => {
    expect(shouldRevokeAccess('canceled')).toBe(true)
  })

  it('should revoke access for unpaid subscriptions', () => {
    expect(shouldRevokeAccess('unpaid')).toBe(true)
  })

  it('should revoke access for past_due subscriptions', () => {
    expect(shouldRevokeAccess('past_due')).toBe(true)
  })

  it('should NOT revoke access for active subscriptions', () => {
    expect(shouldRevokeAccess('active')).toBe(false)
  })

  it('should NOT revoke access for trialing subscriptions', () => {
    expect(shouldRevokeAccess('trialing')).toBe(false)
  })
})
