/**
 * Sanitización de inputs – Hip Hop for Life
 *
 * Helpers Server-side para prevenir XSS.
 * NO usa dependencias externas: escaping manual para texto plano
 * y validación de slug con regex.
 */

// ─── Texto plano (comentarios, nombres, etc.) ────────────────────────

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
}

const HTML_ESCAPE_REGEX = /[&<>"'/]/g

/**
 * Escapa caracteres HTML peligrosos y recorta longitud.
 * Usar para: comentarios de graffiti, nombres de usuario, títulos ingresados por usuarios.
 */
export function sanitizeText(input: string, maxLength = 500): string {
  if (!input || typeof input !== 'string') return ''

  const trimmed = input.trim().slice(0, maxLength)

  return trimmed.replace(HTML_ESCAPE_REGEX, (char) => HTML_ESCAPE_MAP[char] || char)
}

// ─── Slug (blog posts, URLs) ─────────────────────────────────────────

/**
 * Sanitiza un slug para que sea URL-safe.
 * Solo permite: letras minúsculas, números y guiones.
 */
export function sanitizeSlug(input: string): string {
  if (!input || typeof input !== 'string') return ''

  return input
    .toLowerCase()
    .trim()
    .replace(/[áàäâ]/g, 'a')
    .replace(/[éèëê]/g, 'e')
    .replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o')
    .replace(/[úùüû]/g, 'u')
    .replace(/ñ/g, 'n')
    .replace(/\s+/g, '-')           // espacios → guiones
    .replace(/[^a-z0-9-]/g, '')     // eliminar todo lo que no sea alfanum o guion
    .replace(/-+/g, '-')            // colapsar guiones múltiples
    .replace(/^-|-$/g, '')          // quitar guiones al inicio/final
    .slice(0, 200)                  // máx 200 chars
}

// ─── HTML ligero (contenido de blog, admin-only) ─────────────────────

/**
 * Lista blanca de tags permitidos en contenido de blog (markdown renderizado).
 * Solo se usa como referencia: el contenido del blog se escribe por admins
 * y se renderiza como markdown, por lo que XSS es menos riesgoso.
 * Aun así sanitizamos para defensa en profundidad.
 */
const ALLOWED_TAGS = new Set([
  'p', 'br', 'strong', 'em', 'b', 'i', 'u', 's',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li',
  'blockquote', 'pre', 'code',
  'a', 'img',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
  'hr', 'div', 'span',
])

/**
 * Sanitiza HTML eliminando tags peligrosos (script, style, iframe, etc.)
 * Mantiene las tags en la lista blanca.
 */
export function sanitizeHtml(input: string): string {
  if (!input || typeof input !== 'string') return ''

  // Eliminar tags script/style/iframe con su contenido
  let cleaned = input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
    .replace(/<embed\b[^>]*\/?>/gi, '')
    .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, '')

  // Eliminar event handlers (onclick, onerror, onload, etc.)
  cleaned = cleaned.replace(/\s+on\w+\s*=\s*["'][^"']*["']/gi, '')
  cleaned = cleaned.replace(/\s+on\w+\s*=\s*[^\s>]+/gi, '')

  // Eliminar javascript: URLs
  cleaned = cleaned.replace(/href\s*=\s*["']javascript:[^"']*["']/gi, 'href="#"')
  cleaned = cleaned.replace(/src\s*=\s*["']javascript:[^"']*["']/gi, 'src=""')

  // Eliminar tags no permitidos (mantener contenido)
  cleaned = cleaned.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g, (match, tag) => {
    return ALLOWED_TAGS.has(tag.toLowerCase()) ? match : ''
  })

  return cleaned
}
