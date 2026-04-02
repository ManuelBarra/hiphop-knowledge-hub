/**
 * Tests para el sistema de sanitización de inputs
 */
import { sanitizeText, sanitizeSlug, sanitizeHtml } from '@/lib/sanitize'

describe('sanitizeText', () => {
  it('should return empty string for falsy input', () => {
    expect(sanitizeText('')).toBe('')
    expect(sanitizeText('   ')).toBe('')
  })

  it('should escape HTML special characters', () => {
    expect(sanitizeText('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;'
    )
  })

  it('should escape all dangerous characters', () => {
    expect(sanitizeText('&')).toBe('&amp;')
    expect(sanitizeText('<')).toBe('&lt;')
    expect(sanitizeText('>')).toBe('&gt;')
    expect(sanitizeText('"')).toBe('&quot;')
    expect(sanitizeText("'")).toBe('&#x27;')
    expect(sanitizeText('/')).toBe('&#x2F;')
  })

  it('should respect maxLength', () => {
    const longText = 'a'.repeat(600)
    const result = sanitizeText(longText, 500)
    expect(result.length).toBeLessThanOrEqual(500)
  })

  it('should preserve safe text unchanged', () => {
    const safeText = 'Esto es un comentario normal, sin caracteres peligrosos.'
    expect(sanitizeText(safeText)).toBe(safeText)
  })

  it('should trim whitespace', () => {
    expect(sanitizeText('  hello  ')).toBe('hello')
  })

  it('should handle null/undefined gracefully', () => {
    // @ts-expect-error – testing runtime behavior
    expect(sanitizeText(null)).toBe('')
    // @ts-expect-error – testing runtime behavior
    expect(sanitizeText(undefined)).toBe('')
  })
})

describe('sanitizeSlug', () => {
  it('should return empty string for empty input', () => {
    expect(sanitizeSlug('')).toBe('')
  })

  it('should convert to lowercase and remove spaces', () => {
    expect(sanitizeSlug('Hello World')).toBe('hello-world')
  })

  it('should convert accented characters', () => {
    expect(sanitizeSlug('Graffiti de Ilegal a Arte')).toBe('graffiti-de-ilegal-a-arte')
    expect(sanitizeSlug('Música urbana')).toBe('musica-urbana')
    expect(sanitizeSlug('España y la ñ')).toBe('espana-y-la-n')
    expect(sanitizeSlug('cómo aprender')).toBe('como-aprender')
  })

  it('should remove special characters', () => {
    expect(sanitizeSlug('post!@#$%^&*()')).toBe('post')
    expect(sanitizeSlug('slug-with-dashes')).toBe('slug-with-dashes')
    expect(sanitizeSlug('slug_with_underscores')).toBe('slugwithunderscores')
  })

  it('should collapse multiple dashes', () => {
    expect(sanitizeSlug('hello---world')).toBe('hello-world')
    expect(sanitizeSlug('hello   world')).toBe('hello-world')
  })

  it('should strip leading/trailing dashes', () => {
    expect(sanitizeSlug('-my-slug-')).toBe('my-slug')
  })

  it('should enforce max length of 200 chars', () => {
    const longSlug = 'a'.repeat(300)
    expect(sanitizeSlug(longSlug).length).toBeLessThanOrEqual(200)
  })

  it('should handle numbers', () => {
    expect(sanitizeSlug('post-2024')).toBe('post-2024')
    expect(sanitizeSlug('123 test')).toBe('123-test')
  })
})

describe('sanitizeHtml', () => {
  it('should return empty string for empty input', () => {
    expect(sanitizeHtml('')).toBe('')
  })

  it('should remove script tags and their content', () => {
    const input = '<p>Hello</p><script>alert("xss")</script>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain('<script>')
    expect(result).not.toContain('alert')
    expect(result).toContain('<p>Hello</p>')
  })

  it('should remove style tags', () => {
    const input = '<style>body { display:none }</style><p>Content</p>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain('<style>')
    expect(result).not.toContain('display:none')
  })

  it('should remove iframe tags', () => {
    const input = '<iframe src="http://evil.com"></iframe><p>Safe</p>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain('<iframe>')
    expect(result).toContain('<p>Safe</p>')
  })

  it('should remove event handlers', () => {
    const input = '<p onclick="alert(1)">Click me</p>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain('onclick')
    expect(result).not.toContain('alert(1)')
  })

  it('should remove javascript: URLs', () => {
    const input = '<a href="javascript:alert(1)">link</a>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain('javascript:')
  })

  it('should preserve allowed tags', () => {
    const input = '<p><strong>Bold</strong> and <em>italic</em></p>'
    const result = sanitizeHtml(input)
    expect(result).toContain('<strong>Bold</strong>')
    expect(result).toContain('<em>italic</em>')
  })

  it('should preserve lists', () => {
    const input = '<ul><li>Item 1</li><li>Item 2</li></ul>'
    const result = sanitizeHtml(input)
    expect(result).toContain('<ul>')
    expect(result).toContain('<li>Item 1</li>')
  })

  it('should handle null/undefined gracefully', () => {
    // @ts-expect-error – testing runtime behavior
    expect(sanitizeHtml(null)).toBe('')
    // @ts-expect-error – testing runtime behavior
    expect(sanitizeHtml(undefined)).toBe('')
  })
})
