'use client'

import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import { useSession } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  TextAa, ArrowLeft, X, Info, FloppyDisk,
  ClockCounterClockwise, SpinnerGap, CheckCircle,
} from '@phosphor-icons/react'
import Link from 'next/link'
import { jomorEase } from '@/lib/motion'
import type { BarAnalysisResult, SyllableVerse, RhymeScheme } from '@/types'

// ────────────────────────────────────────────────────
// LOCAL TYPES
// ────────────────────────────────────────────────────

interface SavedAnalysis {
  id: string
  title: string | null
  rawText: string
  rhymeScheme: string | null
  totalBars: number
  avgSyllables: number
  createdAt: string
}

type RhymeType = 'consonante' | 'asonante' | 'interna' | 'libre'

interface FiguraRetorica {
  type: 'aliteracion' | 'anafora' | 'metafora' | 'simil'
  label: string
  lines: number[]
}

interface ExtendedAnalysis extends BarAnalysisResult {
  rhymeTypes: RhymeType[]
  schemeLabels: string[]
  figuras: FiguraRetorica[]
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
  let count = 0
  let i = 0
  while (i < w.length) {
    if (VOWELS.includes(w[i])) {
      count++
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
  for (let i = 0; i < words.length - 1; i++) {
    const cur  = words[i].toLowerCase().replace(/[^a-záéíóúü]/g, '')
    const next = words[i + 1].toLowerCase().replace(/[^a-záéíóúü]/g, '')
    if (cur && next && VOWELS.includes(cur[cur.length - 1]) && VOWELS.includes(next[0])) total--
  }
  const lastWord = words[words.length - 1].toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  const lastChar = lastWord[lastWord.length - 1]
  if (lastChar && !'aeiouáéíóúüsn'.includes(lastChar)) total++
  return Math.max(1, total)
}

function getRhymeEnd(line: string): string {
  const words = line.trim().split(/\s+/).filter(Boolean)
  const last = words[words.length - 1]
  if (!last) return ''
  const clean = last.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  let vowelIdx = -1
  for (let i = clean.length - 1; i >= 0; i--) {
    if (VOWELS.includes(clean[i])) { vowelIdx = i; break }
  }
  if (vowelIdx === -1) return clean.slice(-2)
  return clean.slice(vowelIdx)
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

function detectRhymeScheme(ends: string[]): { scheme: RhymeScheme; groups: Record<string, number[]> } {
  const groups: Record<string, number[]> = {}
  const normalized = ends.map((e) =>
    e.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
  )
  normalized.forEach((end, i) => {
    if (!end) return
    const match = Object.keys(groups).find((k) => k === end || levenshtein(k, end) <= 1)
    if (match) groups[match].push(i)
    else groups[end] = [i]
  })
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

// ────────────────────────────────────────────────────
// EXTENDED ANALYSIS
// ────────────────────────────────────────────────────

function normalizeEnd(s: string): string {
  return s.replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
}

function getAssonantEnd(end: string): string {
  return normalizeEnd(end).replace(/[^aeiou]/g, '')
}

function getRhymeType(lineIdx: number, verses: SyllableVerse[], groups: Record<string, number[]>): RhymeType {
  const group = Object.entries(groups).find(([, lines]) => lines.includes(lineIdx))
  if (!group || group[1].length < 2) {
    const words = verses[lineIdx].text.trim().split(/\s+/).filter(Boolean)
    if (words.length >= 4) {
      const wordEnds = words.map(getRhymeEnd)
      for (let i = 0; i < wordEnds.length - 2; i++) {
        for (let j = i + 2; j < wordEnds.length; j++) {
          const e1 = normalizeEnd(wordEnds[i])
          const e2 = normalizeEnd(wordEnds[j])
          if (e1.length >= 2 && e2.length >= 2 && levenshtein(e1, e2) <= 1) return 'interna'
        }
      }
    }
    return 'libre'
  }
  const [, lines] = group
  const otherIdx = lines.find((l) => l !== lineIdx) ?? lines[0]
  const end1 = normalizeEnd(verses[lineIdx].rhymeEnd || '')
  const end2 = normalizeEnd(verses[otherIdx].rhymeEnd || '')
  if (levenshtein(end1, end2) <= 1) return 'consonante'
  const vow1 = getAssonantEnd(end1)
  const vow2 = getAssonantEnd(end2)
  if (vow1.length >= 1 && vow2.length >= 1 && levenshtein(vow1, vow2) <= 1) return 'asonante'
  return 'libre'
}

function getSchemeLabels(verses: SyllableVerse[], groups: Record<string, number[]>): string[] {
  const lineToGroup: Record<number, string> = {}
  Object.entries(groups).forEach(([g, lines]) => {
    if (lines.length >= 2) lines.forEach((l) => { lineToGroup[l] = g })
  })
  const seen: Record<string, string> = {}
  let next = 'A'
  return verses.map((_, i) => {
    const g = lineToGroup[i]
    if (!g) return '—'
    if (!seen[g]) { seen[g] = next; next = String.fromCharCode(next.charCodeAt(0) + 1) }
    return seen[g]
  })
}

function detectFiguras(lines: string[]): FiguraRetorica[] {
  const result: FiguraRetorica[] = []
  {
    let run: number[] = []
    let runWord = ''
    for (let i = 0; i < lines.length; i++) {
      const w = lines[i].trim().split(/\s+/)[0]?.toLowerCase().replace(/[^a-záéíóúüñ]/g, '') || ''
      const continues = run.length > 0 && w === runWord && w.length > 2
      if (continues) {
        run.push(i)
      } else {
        if (run.length >= 2) result.push({ type: 'anafora', label: `"${runWord}"`, lines: [...run] })
        run = w.length > 2 ? [i] : []
        runWord = w
      }
    }
    if (run.length >= 2) result.push({ type: 'anafora', label: `"${runWord}"`, lines: [...run] })
  }
  lines.forEach((line, i) => {
    const words = line.trim().split(/\s+/).filter((w) => w.length > 2)
    const initCons = words.map((w) => {
      const c = w.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')[0]
      return c && !VOWELS.includes(c) ? c : null
    }).filter((c): c is string => c !== null)
    const freq: Record<string, number> = {}
    initCons.forEach((c) => { freq[c] = (freq[c] || 0) + 1 })
    for (const [c, count] of Object.entries(freq)) {
      if (count >= 3) { result.push({ type: 'aliteracion', label: `"/${c}/"`, lines: [i] }); break }
    }
  })
  lines.forEach((line, i) => {
    if (/\b(es|eres|soy|somos)\s+(un|una|el|la|mi|tu)\b/i.test(line) && !/\bcomo\b/i.test(line)) {
      result.push({ type: 'metafora', label: '', lines: [i] })
    }
  })
  lines.forEach((line, i) => {
    if (/\bcomo\s+\w|\bigual que\b|\bparece\b|\bsemejante\s+a\b/i.test(line)) {
      result.push({ type: 'simil', label: '', lines: [i] })
    }
  })
  return result
}

function analyzeText(text: string): ExtendedAnalysis {
  const lines = text.split('\n').filter((l) => l.trim())
  const verses: SyllableVerse[] = lines.map((line) => ({
    text: line,
    syllables: countLineSyllables(line),
    words: line.trim().split(/\s+/).filter(Boolean).length,
    rhymeEnd: getRhymeEnd(line),
  }))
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
    rhymeTypes: verses.map((_, i) => getRhymeType(i, verses, groups)),
    schemeLabels: getSchemeLabels(verses, groups),
    figuras: detectFiguras(lines),
  }
}

// ────────────────────────────────────────────────────
// COLORS & CONFIG
// ────────────────────────────────────────────────────

const RHYME_PALETTE = [
  '#f59e0b', '#06b6d4', '#10b981', '#f43f5e',
  '#8b5cf6', '#ec4899', '#3b82f6', '#22c55e',
  '#f97316', '#a855f7',
]

const RHYME_TYPE_CONFIG: Record<RhymeType, { short: string; color: string }> = {
  consonante: { short: 'C', color: '#10b981' },
  asonante:   { short: 'A', color: '#f59e0b' },
  interna:    { short: 'I', color: '#3b82f6' },
  libre:      { short: '—', color: '#3f3f46' },
}

const FIGURA_CONFIG: Record<FiguraRetorica['type'], { label: string; color: string }> = {
  aliteracion: { label: 'Aliteración', color: '#8b5cf6' },
  anafora:     { label: 'Anáfora',     color: '#06b6d4' },
  metafora:    { label: 'Metáfora',    color: '#f43f5e' },
  simil:       { label: 'Símil',       color: '#f97316' },
}

function getRhymeColor(lineIdx: number, groups: Record<string, number[]>): string | null {
  const entry = Object.entries(groups).find(([, lines]) => lines.includes(lineIdx))
  if (!entry || entry[1].length < 2) return null
  return RHYME_PALETTE[Object.keys(groups).indexOf(entry[0]) % RHYME_PALETTE.length]
}

// Split the last word of a line at the rhyme boundary
function splitLastWordAtRhyme(line: string, rhymeEnd: string): [string, string] {
  if (!rhymeEnd) return [line, '']
  const trimmed = line.trimEnd()
  const lastSpaceIdx = trimmed.lastIndexOf(' ')
  const beforeWord = lastSpaceIdx >= 0 ? line.slice(0, lastSpaceIdx + 1) : ''
  const lastWord = lastSpaceIdx >= 0 ? trimmed.slice(lastSpaceIdx + 1) : trimmed
  if (!lastWord.match(/[a-záéíóúüñ]/i)) return [line, '']

  let alphaCount = 0
  let boundary = lastWord.length
  for (let i = lastWord.length - 1; i >= 0; i--) {
    if (/[a-záéíóúüñ]/i.test(lastWord[i])) {
      alphaCount++
      if (alphaCount >= rhymeEnd.length) { boundary = i; break }
    }
  }
  return [beforeWord + lastWord.slice(0, boundary), lastWord.slice(boundary)]
}

// Escape HTML for safe injection into the highlight overlay
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// Build the HTML string for the highlight overlay
function buildHighlightHtml(value: string, result: ExtendedAnalysis | null): string {
  if (!value) return ''
  const allLines = value.split('\n')
  let verseIdx = 0

  return allLines.map((line, i) => {
    const suffix = i < allLines.length - 1 ? '\n' : ''

    if (!line.trim()) return escapeHtml(line) + suffix

    const rhymeColor = result ? getRhymeColor(verseIdx, result.rhymeGroups) : null
    const verse = result?.verses[verseIdx]
    verseIdx++

    if (!rhymeColor || !verse?.rhymeEnd) return escapeHtml(line) + suffix

    const [before, highlight] = splitLastWordAtRhyme(line, verse.rhymeEnd)
    if (!highlight) return escapeHtml(line) + suffix

    return (
      escapeHtml(before) +
      `<span style="background-color:${rhymeColor}35;color:${rhymeColor};border-radius:3px;padding:0 1px">${escapeHtml(highlight)}</span>` +
      suffix
    )
  }).join('')
}

// ────────────────────────────────────────────────────
// HIGHLIGHTED TEXTAREA COMPONENT
// Overlay technique: transparent textarea over colored HTML div
// ────────────────────────────────────────────────────

// Shared styles — must match exactly between textarea and highlight div
const EDITOR_FONT_STYLE: React.CSSProperties = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  fontSize: '13px',
  lineHeight: '1.7',
  padding: '20px',
  letterSpacing: 'normal',
  wordSpacing: 'normal',
}

function HighlightedTextarea({
  value,
  onChange,
  result,
}: {
  value: string
  onChange: (v: string) => void
  result: ExtendedAnalysis | null
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const highlightRef = useRef<HTMLDivElement>(null)

  const syncScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop
    }
  }

  const html = useMemo(() => buildHighlightHtml(value, result), [value, result])

  return (
    <div className="relative flex-1 min-h-[320px] bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden focus-within:border-zinc-600 transition-colors">

      {/* Highlight layer — sits behind the textarea, never receives pointer events */}
      <div
        ref={highlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        style={{
          ...EDITOR_FONT_STYLE,
          whiteSpace: 'pre-wrap',
          overflowWrap: 'break-word',
          wordBreak: 'break-word',
          color: '#71717a', // zinc-500 — base text color
        }}
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Custom placeholder — visible only when textarea is empty */}
      {!value && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none whitespace-pre text-zinc-700"
          style={EDITOR_FONT_STYLE}
        >
          {'Escribe tus letras aquí...\n\nCada línea = un verso\nMáx. recomendado: 24 versos'}
        </div>
      )}

      {/* Actual textarea — transparent text, visible caret */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={syncScroll}
        aria-label="Escribe tus barras aquí"
        spellCheck={false}
        className="absolute inset-0 w-full h-full bg-transparent resize-none focus:outline-none"
        style={{
          ...EDITOR_FONT_STYLE,
          color: 'transparent',
          caretColor: '#a1a1aa',
        }}
      />
    </div>
  )
}

// ────────────────────────────────────────────────────
// RESULTS COMPONENTS
// ────────────────────────────────────────────────────

function SyllableBar({ count, avg }: { count: number; avg: number }) {
  const max = Math.max(avg * 1.5, count, 14)
  const pct = (count / max) * 100
  const diff = count - avg
  const color = Math.abs(diff) <= 1 ? '#10b981' : Math.abs(diff) <= 3 ? '#f59e0b' : '#f43f5e'
  return (
    <div className="flex items-center gap-2 flex-1 min-w-0">
      <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] font-mono w-5 text-right" style={{ color }}>{count}</span>
    </div>
  )
}

function VerseRow({ verse, idx, schemeLabel, rhymeType, rhymeColor, avg }: {
  verse: SyllableVerse
  idx: number
  schemeLabel: string
  rhymeType: RhymeType
  rhymeColor: string | null
  avg: number
}) {
  const typeConfig = RHYME_TYPE_CONFIG[rhymeType]
  return (
    <div className="flex items-start gap-2 py-2">
      <span className="text-[10px] font-mono text-zinc-700 w-4 flex-shrink-0 mt-1 text-right">{idx + 1}</span>
      <span
        className="text-[10px] font-mono w-4 flex-shrink-0 mt-1 font-semibold text-center"
        style={{ color: rhymeColor || '#3f3f46' }}
      >
        {schemeLabel}
      </span>
      <div
        className="w-0.5 self-stretch rounded-full flex-shrink-0 transition-colors duration-300"
        style={{ backgroundColor: rhymeColor || '#27272a' }}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-zinc-400 font-light leading-relaxed truncate">{verse.text}</p>
        <div className="flex items-center gap-2 mt-1">
          <SyllableBar count={verse.syllables} avg={avg} />
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: typeConfig.color }}
            title={rhymeType}
          />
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
  const [result, setResult] = useState<ExtendedAnalysis | null>(null)
  const [showInfo, setShowInfo] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [history, setHistory] = useState<SavedAnalysis[]>([])
  const [loadingHistory, setLoadingHistory] = useState(false)

  // Real-time analysis with 300ms debounce
  useEffect(() => {
    if (!text.trim()) { setResult(null); return }
    const timer = setTimeout(() => {
      setResult(analyzeText(text))
      setSaved(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [text])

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

  const handleClear = () => { setText(''); setResult(null); setSaved(false) }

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

  const versoCount = text.split('\n').filter((l) => l.trim()).length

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

      {/* Info panel */}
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
                    <li>— Las sílabas que riman se colorean directamente en el editor mientras escribes</li>
                    <li>— Cada color corresponde a un grupo de rima distinto</li>
                    <li>— Cuenta sílabas con reglas de sinalefa y compensación aguda</li>
                    <li>— Tipo de rima por verso: <span style={{ color: '#10b981' }}>C</span> consonante · <span style={{ color: '#f59e0b' }}>A</span> asonante · <span style={{ color: '#3b82f6' }}>I</span> interna</li>
                    <li>— Detecta figuras retóricas: aliteración, anáfora, metáfora, símil</li>
                    <li>— 2 versos = 1 barra</li>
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
                      <p className="text-sm text-zinc-300 truncate">{item.rawText.split('\n')[0] || 'Sin título'}</p>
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

      {/* Main layout */}
      {tab === 'analyze' && (
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* ── Left: highlighted editor ── */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-600 uppercase tracking-widest flex items-center gap-2">
                <TextAa size={12} />
                Tus barras
              </p>
              <div className="flex gap-3">
                <button onClick={handleExample} className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
                  Ejemplo
                </button>
                {text && (
                  <button onClick={handleClear} className="text-xs text-zinc-600 hover:text-red-400 transition-colors">
                    Limpiar
                  </button>
                )}
              </div>
            </div>

            {/* Highlighted textarea */}
            <HighlightedTextarea value={text} onChange={setText} result={result} />

            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-700">
                {versoCount} {versoCount === 1 ? 'verso' : 'versos'}
                {result && <> · {result.totalBars} barras</>}
              </span>
              {/* Rhyme type legend */}
              <div className="flex items-center gap-3">
                {(['consonante', 'asonante', 'interna', 'libre'] as RhymeType[]).map((t) => (
                  <span key={t} className="flex items-center gap-1" title={t}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: RHYME_TYPE_CONFIG[t].color }} />
                    <span className="text-[9px] text-zinc-600">{t.slice(0, 3)}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: results ── */}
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
                  <p className="text-sm text-zinc-600 font-light">Empieza a escribir para ver el análisis</p>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: jomorEase }}
                  className="space-y-6"
                >
                  {/* Stats */}
                  <div className="grid grid-cols-4 gap-px bg-zinc-800 rounded-2xl overflow-hidden">
                    {[
                      { label: 'Barras',     value: result.totalBars },
                      { label: 'Síl. prom.', value: result.avgSyllables },
                      { label: 'Mín.',       value: result.minSyllables },
                      { label: 'Máx.',       value: result.maxSyllables },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-zinc-900 px-4 py-4 text-center">
                        <p className="text-xl font-extralight text-white">{stat.value}</p>
                        <p className="text-[10px] text-zinc-600 uppercase tracking-wider mt-0.5">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Rhyme scheme */}
                  <div className="flex items-center gap-3 p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl">
                    <div className="text-center min-w-[64px]">
                      <p className="text-2xl font-mono font-extralight text-[var(--accent)]">{result.rhymeScheme}</p>
                      <p className="text-[9px] text-zinc-600 uppercase tracking-widest">Esquema</p>
                    </div>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed flex-1">
                      {SCHEME_DESCRIPTIONS[result.rhymeScheme]}
                    </p>
                  </div>

                  {/* Verse-by-verse */}
                  <div>
                    <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">Análisis verso a verso</p>
                    <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-4 divide-y divide-zinc-800/40">
                      {result.verses.map((verse, i) => (
                        <VerseRow
                          key={i}
                          verse={verse}
                          idx={i}
                          schemeLabel={result.schemeLabels[i]}
                          rhymeType={result.rhymeTypes[i]}
                          rhymeColor={getRhymeColor(i, result.rhymeGroups)}
                          avg={result.avgSyllables}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Rhyme groups */}
                  {Object.entries(result.rhymeGroups).filter(([, l]) => l.length >= 2).length > 0 && (
                    <div>
                      <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">Grupos de rima</p>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(result.rhymeGroups)
                          .filter(([, lines]) => lines.length >= 2)
                          .map(([end, lines], i) => (
                            <div key={end} className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 rounded-full">
                              <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                aria-hidden="true"
                                style={{ backgroundColor: RHYME_PALETTE[i % RHYME_PALETTE.length] }}
                              />
                              <span className="text-xs font-mono text-zinc-300">-{end}</span>
                              <span className="text-[10px] text-zinc-600">({lines.map((l) => l + 1).join(', ')})</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Figuras retóricas */}
                  {result.figuras.length > 0 && (
                    <div>
                      <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">
                        Figuras retóricas ({result.figuras.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.figuras.map((fig, i) => {
                          const cfg = FIGURA_CONFIG[fig.type]
                          return (
                            <div
                              key={i}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
                              style={{ borderColor: cfg.color + '40', backgroundColor: cfg.color + '12' }}
                            >
                              <span className="text-xs font-light" style={{ color: cfg.color }}>{cfg.label}</span>
                              {fig.label && <span className="text-xs text-zinc-400 font-mono">{fig.label}</span>}
                              <span className="text-[10px] text-zinc-600">v.{fig.lines.map((l) => l + 1).join(', ')}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Save */}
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
                      {saving ? <SpinnerGap size={13} className="animate-spin" /> : saved ? <CheckCircle size={13} /> : <FloppyDisk size={13} />}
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
