/**
 * Tests para utilidades generales
 */

describe('XP System', () => {
  const XP_THRESHOLDS = {
    Toy: 0,
    Writer: 500,
    King: 2000,
    Legend: 5000,
  }

  function getRank(points: number): string {
    if (points >= 5000) return 'Legend'
    if (points >= 2000) return 'King'
    if (points >= 500) return 'Writer'
    return 'Toy'
  }

  describe('getRank', () => {
    it('should return Toy for 0 points', () => {
      expect(getRank(0)).toBe('Toy')
    })

    it('should return Toy for points below 500', () => {
      expect(getRank(499)).toBe('Toy')
      expect(getRank(100)).toBe('Toy')
    })

    it('should return Writer for 500-1999 points', () => {
      expect(getRank(500)).toBe('Writer')
      expect(getRank(1000)).toBe('Writer')
      expect(getRank(1999)).toBe('Writer')
    })

    it('should return King for 2000-4999 points', () => {
      expect(getRank(2000)).toBe('King')
      expect(getRank(3500)).toBe('King')
      expect(getRank(4999)).toBe('King')
    })

    it('should return Legend for 5000+ points', () => {
      expect(getRank(5000)).toBe('Legend')
      expect(getRank(10000)).toBe('Legend')
    })
  })
})

describe('Image Validation', () => {
  const MAX_SIZE_MB = 5
  const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024

  function validateImageSize(base64Data: string): boolean {
    const data = base64Data.split(',')[1] || base64Data
    const sizeInBytes = Math.ceil((data.length * 3) / 4)
    return sizeInBytes <= MAX_SIZE_BYTES
  }

  function isValidImageFormat(imageData: string): boolean {
    return imageData.startsWith('data:image/')
  }

  describe('validateImageSize', () => {
    it('should accept images under 5MB', () => {
      // Small base64 string (few bytes)
      const smallImage = 'data:image/png;base64,iVBORw0KGgo='
      expect(validateImageSize(smallImage)).toBe(true)
    })

    it('should reject images over 5MB', () => {
      // Create a large base64 string (> 5MB)
      const largeData = 'A'.repeat(7 * 1024 * 1024) // ~7MB
      const largeImage = `data:image/png;base64,${largeData}`
      expect(validateImageSize(largeImage)).toBe(false)
    })
  })

  describe('isValidImageFormat', () => {
    it('should accept valid image formats', () => {
      expect(isValidImageFormat('data:image/png;base64,abc')).toBe(true)
      expect(isValidImageFormat('data:image/jpeg;base64,abc')).toBe(true)
      expect(isValidImageFormat('data:image/gif;base64,abc')).toBe(true)
      expect(isValidImageFormat('data:image/webp;base64,abc')).toBe(true)
    })

    it('should reject invalid formats', () => {
      expect(isValidImageFormat('data:text/plain;base64,abc')).toBe(false)
      expect(isValidImageFormat('not-an-image')).toBe(false)
      expect(isValidImageFormat('')).toBe(false)
    })
  })
})

describe('Branch Validation', () => {
  const VALID_BRANCHES = ['mcing', 'djing', 'breaking', 'graffiti', 'knowledge', 'production']

  function isValidBranch(branchId: string): boolean {
    return VALID_BRANCHES.includes(branchId)
  }

  it('should accept all valid branches', () => {
    VALID_BRANCHES.forEach(branch => {
      expect(isValidBranch(branch)).toBe(true)
    })
  })

  it('should reject invalid branches', () => {
    expect(isValidBranch('invalid')).toBe(false)
    expect(isValidBranch('')).toBe(false)
    expect(isValidBranch('MCING')).toBe(false) // case sensitive
  })
})

describe('Date Utilities', () => {
  function isToday(date: Date): boolean {
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  function formatRelativeTime(date: Date): string {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Ahora'
    if (diffMins < 60) return `Hace ${diffMins} min`
    if (diffHours < 24) return `Hace ${diffHours}h`
    if (diffDays < 7) return `Hace ${diffDays}d`
    return date.toLocaleDateString()
  }

  describe('isToday', () => {
    it('should return true for today', () => {
      expect(isToday(new Date())).toBe(true)
    })

    it('should return false for yesterday', () => {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      expect(isToday(yesterday)).toBe(false)
    })
  })

  describe('formatRelativeTime', () => {
    it('should return "Ahora" for recent times', () => {
      const now = new Date()
      expect(formatRelativeTime(now)).toBe('Ahora')
    })

    it('should return minutes for times under an hour', () => {
      const thirtyMinsAgo = new Date(Date.now() - 30 * 60000)
      expect(formatRelativeTime(thirtyMinsAgo)).toBe('Hace 30 min')
    })

    it('should return hours for times under a day', () => {
      const fiveHoursAgo = new Date(Date.now() - 5 * 3600000)
      expect(formatRelativeTime(fiveHoursAgo)).toBe('Hace 5h')
    })
  })
})
