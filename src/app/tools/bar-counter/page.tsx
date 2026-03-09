'use client'

import { useState, useCallback, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import { TextAa, ArrowLeft, X, Info, FloppyDisk, ClockCounterClockwise, SpinnerGap, CheckCircle } from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'
import type { BarAnalysisResult, SyllableVerse, RhymeScheme } from '@/types'

interface SavedAnalysis {
  id: string
  title: string | null
  rawText: string
  rhymeScheme: string | null
  totalBars: number
  avgSyllables: number
  createdAt: string
}

// ────────────────────────────────────────────────────
// SYLLABLE ENGINE (Spanish)
// ────────────────────────────────────────────────────

const VOWELS = 'aeiouáéíóúü'
const STRONG = 'aeoáéó'
const WEAK   = 'iuíúü'

function countSyllablesSpanish(word: string): number {
  if (!word) return 0
  const w = word.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (!w) return 0

  // Basic syllable count: vowel clusters
  let count = 0
  let i = 0

  while (i < w.length) {
    if (VOWELS.includes(w[i])) {
      count++
      // Handle diphthongs: strong+weak or weak+strong (same syllable)
      if (i + 1 < w.length && VOWELS.includes(w[i + 1])) {
        const a = w[i], b = w[i + 1]
        const isDiphthong =
          (STRONG.includes(a) && WEAK.includes(b)) ||
          (WEAK.includes(a) && STRONG.includes(b)) ||
          (WEAK.includes(a) && WEAK.includes(b))
        if (isDiphthong) i++
      }
    }
    i++
  }

  return Math.max(1, count)
}

function countLineSyllables(line: string): number {
  const words = line.trim().split(/\s+/).filter(Boolean)
  if (!words.length) return 0

  let total = words.reduce((sum, w) => sum + countSyllablesSpanish(w), 0)

  // Sinalefa: merge final vowel of word with initial vowel of next word (subtract 1 per merge)
  for (let i = 0; i < words.length - 1; i++) {
    const current = words[i].toLowerCase().replace(/[^a-záéíóúü]/g, '')
    const next    = words[i + 1].toLowerCase().replace(/[^a-záéíóúü]/g, '')
    if (current && next && VOWELS.includes(current[current.length - 1]) && VOWELS.includes(next[0])) {
      total--
    }
  }

  // Compensación final: if last syllable is stressed, add 1 (oxítona rule)
  // Simple heuristic: if last word ends in consonant (not s or n), add 1
  const lastWord = words[words.length - 1].toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  const lastChar = lastWord[lastWord.length - 1]
  if (lastChar && !'aeiouáéíóúüsn'.includes(lastChar)) {
    total++
  }

  return Math.max(1, total)
}

function getRhymeEnd(line: string): string {
  const words = line.trim().split(/\s+/).filter(Boolean)
  const last = words[words.length - 1]
  if (!last) return ''

  // Get the last vowel group + following consonants
  const clean = last.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  // Find last stressed vowel group (simplified: last 2-4 chars starting at last vowel)
  let vowelIdx = -1
  for (let i = clean.length - 1; i >= 0; i--) {
    if (VOWELS.includes(clean[i])) {
      vowelIdx = i
      break
    }
  }
  if (vowelIdx === -1) return clean.slice(-2)
  return clean.slice(vowelIdx)
}

function detectRhymeScheme(ends: string[]): { scheme: RhymeScheme; groups: Record<string, number[]> } {
  const groups: Record<string, number[]> = {}

  // Group lines by rhyme endings (fuzzy match: normalize)
  const normalized = ends.map((e) =>
    e.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
  )

  normalized.forEach((end, i) => {
    if (!end) return
    const match = Object.keys(groups).find((k) => k === end || levenshtein(k, end) <= 1)
    if (match) {
      groups[match].push(i)
    } else {
      groups[end] = [i]
    }
  })

  // Determine scheme from first 4 lines
  const lineToGroup: Record<number, string> = {}
  Object.entries(groups).forEach(([g, lines]) => {
    lines.forEach((l) => { lineToGroup[l] = g })
  })

  const n = Math.min(4, ends.length)
  const labels: string[] = []
  const seen: Record<string, string> = {}
  let next = 'A'

  for (let i = 0; i < n; i++) {
    const g = lineToGroup[i] || `_${i}`
    if (!seen[g]) { seen[g] = next; next = String.fromCharCode(next.charCodeAt(0) + 1) }
    labels.push(seen[g])
  }

  const pattern = labels.join('')
  let scheme: RhymeScheme = 'free'

  if (pattern === 'AABB' || pattern === 'AAB' || pattern === 'AA') scheme = 'AABB'
  else if (pattern === 'ABAB') scheme = 'ABAB'
  else if (pattern === 'ABBA') scheme = 'ABBA'
  else if (pattern === 'AAAA' || pattern === 'AAA') scheme = 'AAAA'
  else if (Object.keys(groups).length <= n * 0.6) scheme = 'mixed'

  return { scheme, groups }
}

function levenshtein(a: string, b: string): number {
  if (!a.length) return b.length
  if (!b.length) return a.length
  const m: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  )
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      m[i][j] = a[i - 1] === b[j - 1]
        ? m[i - 1][j - 1]
        : 1 + Math.min(m[i - 1][j], m[i][j - 1], m[i - 1][j - 1])
    }
  }
  return m[a.length][b.length]
}

function analyzeText(text: string): BarAnalysisResult {
  const lines = text.split('\n').filter((l) => l.trim())

  const verses: SyllableVerse[] = lines.map((line) => {
    const syllables = countLineSyllables(line)
    const words = line.trim().split(/\s+/).filter(Boolean).length
    const rhymeEnd = getRhymeEnd(line)
    return { text: line, syllables, words, rhymeEnd }
  })

  const sylCounts = verses.map((v) => v.syllables)
  const avg = sylCounts.length ? sylCounts.reduce((a, b) => a + b, 0) / sylCounts.length : 0
  const ends = verses.map((v) => v.rhymeEnd || '')
  const { scheme, groups } = detectRhymeScheme(ends)

  return {
    verses,
    totalBars: Math.ceil(verses.length / 2),
    avgSyllables: Math.round(avg * 10) / 10,
    minSyllables: sylCounts.length ? Math.min(...sylCounts) : 0,
    maxSyllables: sylCounts.length ? Math.max(...sylCounts) : 0,
    rhymeScheme: scheme,
    rhymeGroups: groups,
  }
}

// ────────────────────────────────────────────────────
// RHYME COLORS
// ────────────────────────────────────────────────────

const RHYME_PALETTE = [
  '#f59e0b', '#06b6d4', '#10b981', '#f43f5e',
  '#8b5cf6', '#ec4899', '#3b82f6', '#22c55e',
  '#f97316', '#a855f7',
]

function getRhymeColor(lineIdx: number, groups: Record<string, number[]>): string | null {
  const entry = Object.entries(groups).find(([, lines]) => lines.includes(lineIdx))
  if (!entry || entry[1].length < 2) return null
  const groupIdx = Object.keys(groups).indexOf(entry[0])
  return RHYME_PALETTE[groupIdx % RHYME_PALETTE.length]
}

// ────────────────────────────────────────────────────
// COMPONENTS
// ────────────────────────────────────────────────────

function SyllableBar({ count, avg }: { count: number; avg: number }) {
  const max = Math.max(avg * 1.5, count, 14)
  const pct = (count / max) * 100
  const diff = count - avg
  const color = Math.abs(diff) <= 1 ? '#10b981' : Math.abs(diff) <= 3 ? '#f59e0b' : '#f43f5e'

  return (
    <div className="flex items-center gap-2 flex-1 min-w-0">
      <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs font-mono w-6 text-right" style={{ color }}>
        {count}
      </span>
    </div>
  )
}

function VerseRow({ verse, idx, rhymeColor, avg }: {
  verse: SyllableVerse
  idx: number
  rhymeColor: string | null
  avg: number
}) {
  return (
    <div className="flex items-start gap-3 py-2 group">
      {/* Line number */}
      <span className="text-[10px] font-mono text-zinc-700 w-5 flex-shrink-0 mt-1">{idx + 1}</span>

      {/* Rhyme indicator */}
      <div
        className="w-1 self-stretch rounded-full flex-shrink-0 transition-all duration-300"
        style={{ backgroundColor: rhymeColor || '#27272a' }}
      />

      {/* Verse text */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-zinc-300 font-light leading-relaxed truncate">{verse.text}</p>
        <div className="flex items-center gap-3 mt-1">
          <SyllableBar count={verse.syllables} avg={avg} />
          <span className="text-[10px] text-zinc-600 flex-shrink-0">
            {verse.words} {verse.words === 1 ? 'pal.' : 'pal.'}
          </span>
        </div>
      </div>
    </div>
  )
}

const SCHEME_DESCRIPTIONS: Record<RhymeScheme, string> = {
  'AABB': 'Pareados — versos consecutivos riman entre sí.',
  'ABAB': 'Alterna — el 1 rima con el 3, el 2 con el 4.',
  'ABBA': 'Abrazada — el 1 rima con el 4, el 2 con el 3.',
  'AAAA': 'Monorrima — todos los versos tienen la misma rima.',
  'mixed': 'Mixta — combinación de esquemas distintos.',
  'free': 'Libre — sin esquema de rima definido.',
}

// ────────────────────────────────────────────────────
// PAGE
// ────────────────────────────────────────────────────

const EXAMPLE = `Escribo letras que rompen el molde
cada barra vale oro aunque el mundo no lo comprenda
mi flow es simple pero el mensaje se condensa
en cada sílaba que lanzo con mi alma intensa`

export default function BarCounterPage() {
  const { data: session } = useSession()
  const [tab, setTab] = useState<'analyze' | 'history'>('analyze')
  const [text, setText] = useState('')
  const [result, setResult] = useState<BarAnalysisResult | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [history, setHistory] = useState<SavedAnalysis[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)

  const loadHistory = useCallback(async () => {
    if (!session) return
    setLoadingHistory(true)
    try {
      const res = await fetch('/api/tools/bar-analysis')
      if (res.ok) setHistory(await res.json())
    } catch {}
    finally { setLoadingHistory(false) }
  }, [session])

  useEffect(() => {
    if (tab === 'history') loadHistory()
  }, [tab, loadHistory])

  const handleAnalyze = useCallback(() => {
    if (!text.trim()) return
    setResult(analyzeText(text))
    setSaved(false)
  }, [text])

  const handleClear = () => {
    setText('')
    setResult(null)
    setSaved(false)
  }

  const handleExample = () => {
    setText(EXAMPLE)
    setResult(analyzeText(EXAMPLE))
    setSaved(false)
  }

  const handleSave = async () => {
    if (!result || saving || saved) return
    setSaving(true)
    try {
      const res = await fetch('/api/tools/bar-analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawText: text,
          syllableData: result.verses,
          rhymeScheme: result.rhymeScheme,
          totalBars: result.totalBars,
          avgSyllables: result.avgSyllables,
        }),
      })
      if (res.ok) setSaved(true)
    } catch {}
    finally { setSaving(false) }
  }

  const loadAnalysis = (item: SavedAnalysis) => {
    setText(item.rawText)
    setResult(analyzeText(item.rawText))
    setSaved(true)
    setTab('analyze')
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-900">
        <div className="flex items-center gap-4">
          <Link
            href="/doforlove/mcing"
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            MCing
          </Link>
          <div>
            <p className="text-[10px] text-zinc-600 uppercase tracking-widest">Herramientas</p>
            <h1 className="text-base font-light text-white">
              Analizador de <span className="italic text-[var(--accent)]">Barras</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {session && (
            <button
              onClick={() => setTab(tab === 'history' ? 'analyze' : 'history')}
              aria-label="Ver historial"
              className={`flex items-center gap-1.5 text-xs transition-colors ${tab === 'history' ? 'text-[var(--accent)]' : 'text-zinc-600 hover:text-white'}`}
            >
              <ClockCounterClockwise size={16} />
              Historial
            </button>
          )}
          <button
            onClick={() => setShowInfo(!showInfo)}
            aria-label="Información"
            className="text-zinc-600 hover:text-white transition-colors"
          >
            <Info size={18} />
          </button>
        </div>
      </header>

      {/* Info tooltip */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-zinc-900 border-b border-zinc-800 px-6 py-4"
          >
            <div className="max-w-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white font-light mb-2">Cómo funciona</p>
                  <ul className="space-y-1 text-xs text-zinc-400 font-light">
                    <li>— Cuenta sílabas en español con reglas de sinalefa</li>
                    <li>— Aplica compensación de verso agudo/esdrújulo</li>
                    <li>— Detecta esquema de rimas con distancia de Levenshtein</li>
                    <li>— Colorea grupos de rima coincidentes</li>
                    <li>— Cada línea = un verso / 2 versos = 1 barra</li>
                  </ul>
                </div>
                <button onClick={() => setShowInfo(false)} className="text-zinc-600 hover:text-white ml-4">
                  <X size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* History tab */}
      <AnimatePresence mode="wait">
        {tab === 'history' && (
          <motion.div
            key="history"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="max-w-5xl mx-auto px-6 py-10"
          >
            <p className="text-xs text-zinc-600 uppercase tracking-widest mb-6">Análisis guardados</p>
            {loadingHistory ? (
              <div className="flex items-center justify-center py-16">
                <SpinnerGap size={24} className="animate-spin text-zinc-600" />
              </div>
            ) : history.length === 0 ? (
              <div className="text-center py-16">
                <TextAa size={32} className="text-zinc-800 mx-auto mb-3" />
                <p className="text-sm text-zinc-600">Aún no has guardado ningún análisis</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-900">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => loadAnalysis(item)}
                    className="w-full text-left py-4 flex items-start gap-4 hover:bg-zinc-900/40 px-3 -mx-3 rounded-xl transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-zinc-300 truncate">
                        {item.rawText.split('\n')[0] || 'Sin título'}
                      </p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-xs text-zinc-600">{item.totalBars} barras</span>
                        <span className="text-xs text-zinc-600">~{item.avgSyllables} síl./verso</span>
                        <span className="text-xs font-mono text-[var(--accent)]">{item.rhymeScheme}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-zinc-700 flex-shrink-0 mt-1">
                      {new Date(item.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {tab === 'analyze' && (
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input panel */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-zinc-600 uppercase tracking-widest flex items-center gap-2">
              <TextAa size={12} />
              Tus barras
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleExample}
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                Ejemplo
              </button>
              {text && (
                <button
                  onClick={handleClear}
                  className="text-xs text-zinc-600 hover:text-red-400 transition-colors"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Escribe tus barras aquí"
            placeholder={`Pegá tus letras acá...\n\nCada línea = un verso\nMáx. recomendado: 24 versos`}
            className="flex-1 min-h-[320px] w-full bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 text-sm text-zinc-300 font-light leading-relaxed placeholder-zinc-700 focus:outline-none focus:border-zinc-600 resize-none transition-colors"
            spellCheck={false}
          />

          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-700">
              {text.split('\n').filter((l) => l.trim()).length} versos
            </span>
            <button
              onClick={handleAnalyze}
              disabled={!text.trim()}
              className="px-6 py-2.5 bg-[var(--accent)] text-black text-sm font-light rounded-full hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Analizar barras
            </button>
          </div>
        </div>

        {/* Results panel */}
        <div>
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full min-h-[400px] text-center"
              >
                <div className="w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center mb-4">
                  <TextAa size={24} className="text-zinc-700" />
                </div>
                <p className="text-sm text-zinc-600 font-light">
                  Pegá tus letras y presioná analizar
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: jomorEase }}
                className="space-y-6"
              >
                {/* Stats row */}
                <div className="grid grid-cols-4 gap-px bg-zinc-800 rounded-2xl overflow-hidden">
                  {[
                    { label: 'Barras', value: result.totalBars },
                    { label: 'Síl. prom.', value: result.avgSyllables },
                    { label: 'Mín.', value: result.minSyllables },
                    { label: 'Máx.', value: result.maxSyllables },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-zinc-900 px-4 py-4 text-center">
                      <p className="text-xl font-extralight text-white">{stat.value}</p>
                      <p className="text-[10px] text-zinc-600 uppercase tracking-wider mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Rhyme scheme */}
                <div className="flex items-center gap-3 p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
                  <div className="text-center">
                    <p className="text-2xl font-mono font-extralight text-[var(--accent)]">
                      {result.rhymeScheme}
                    </p>
                    <p className="text-[9px] text-zinc-600 uppercase tracking-widest">Esquema</p>
                  </div>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed flex-1">
                    {SCHEME_DESCRIPTIONS[result.rhymeScheme]}
                  </p>
                </div>

                {/* Verse analysis */}
                <div>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">
                    Análisis verso a verso
                  </p>
                  <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 divide-y divide-zinc-800/50">
                    {result.verses.map((verse, i) => (
                      <VerseRow
                        key={i}
                        verse={verse}
                        idx={i}
                        rhymeColor={getRhymeColor(i, result.rhymeGroups)}
                        avg={result.avgSyllables}
                      />
                    ))}
                  </div>
                </div>

                {/* Rhyme legend */}
                {Object.entries(result.rhymeGroups).filter(([, lines]) => lines.length >= 2).length > 0 && (
                  <div>
                    <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">Grupos de rima</p>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(result.rhymeGroups)
                        .filter(([, lines]) => lines.length >= 2)
                        .map(([end, lines], i) => (
                          <div
                            key={end}
                            className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 rounded-full"
                          >
                            <div
                              className="w-2 h-2 rounded-full flex-shrink-0"
                              aria-hidden="true"
                              style={{ backgroundColor: RHYME_PALETTE[i % RHYME_PALETTE.length] }}
                            />
                            <span className="text-xs font-mono text-zinc-300">-{end}</span>
                            <span className="text-[10px] text-zinc-600">
                              ({lines.map((l) => l + 1).join(', ')})
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Save button */}
                {session ? (
                  <button
                    onClick={handleSave}
                    disabled={saving || saved}
                    className={`flex items-center gap-2 text-xs px-4 py-2 rounded-full transition-all ${
                      saved
                        ? 'text-emerald-400 border border-emerald-400/30 cursor-default'
                        : 'text-zinc-500 border border-zinc-800 hover:text-white hover:border-zinc-600'
                    }`}
                  >
                    {saving ? (
                      <SpinnerGap size={13} className="animate-spin" />
                    ) : saved ? (
                      <CheckCircle size={13} />
                    ) : (
                      <FloppyDisk size={13} />
                    )}
                    {saved ? 'Guardado' : 'Guardar análisis'}
                  </button>
                ) : (
                  <p className="text-xs text-zinc-700">
                    <a href="/auth/login" className="text-[var(--accent)] hover:underline">Inicia sesión</a> para guardar análisis
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      )}
    </div>
  )
}
