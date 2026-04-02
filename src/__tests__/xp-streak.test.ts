/**
 * Tests para el sistema de XP y streaks
 */
import { calcNewStreak } from '@/lib/xp'

describe('calcNewStreak', () => {
  const now = new Date()

  it('should return 1 when no lastActivity (first activity)', () => {
    const result = calcNewStreak(0, null)
    expect(result).toBe(1)
  })

  it('should return 1 when no lastActivity, even with existing streak', () => {
    const result = calcNewStreak(5, null)
    expect(result).toBe(1)
  })

  it('should increment streak when lastActivity was yesterday', () => {
    const yesterday = new Date(now)
    yesterday.setDate(yesterday.getDate() - 1)
    const result = calcNewStreak(3, yesterday)
    expect(result).toBe(4)
  })

  it('should maintain streak when lastActivity was today', () => {
    const today = new Date(now)
    today.setHours(now.getHours() - 2) // 2 hours ago, same day
    const result = calcNewStreak(5, today)
    expect(result).toBe(5)
  })

  it('should reset to 1 when streak is broken (>1 day gap)', () => {
    const twoDaysAgo = new Date(now)
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)
    const result = calcNewStreak(10, twoDaysAgo)
    expect(result).toBe(1)
  })

  it('should reset to 1 after 30+ days gap', () => {
    const longAgo = new Date(now)
    longAgo.setDate(longAgo.getDate() - 30)
    const result = calcNewStreak(100, longAgo)
    expect(result).toBe(1)
  })

  it('should never return less than 1', () => {
    const longAgo = new Date(2020, 1, 1)
    const result = calcNewStreak(0, longAgo)
    expect(result).toBeGreaterThanOrEqual(1)
  })
})
