// ════════════════════════════════════════════════════════════════
// Bar Analyzer Zustand Store — "Notepad for MCs"
// Reactive (React) + Imperative (Worker/ProseMirror) access
// ════════════════════════════════════════════════════════════════

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  AnalysisResult,
  AnalyzerSettings,
  DecorationData,
  AnalyzeRequest,
  AnalyzeResponse,
} from '@/lib/bar-analyzer/types'

// ─── Defaults ────────────────────────────────────────────────

const DEFAULTS: AnalyzerSettings = {
  seseo: true,
  commaBreaksSinalefa: false,
  sinalefaStrict: false,
  minMultiLength: 2,
  windowSize: 8,
}

// ─── Types ───────────────────────────────────────────────────

export type DocStatus = 'new' | 'draft' | 'saved' | 'saving'
export type ActivePanel = 'editor' | 'results' | 'history'

export interface SavedAnalysis {
  id: string
  title: string | null
  rawText: string
  rhymeScheme: string | null
  totalBars: number
  avgSyllables: number
  createdAt: string
  updatedAt?: string
}

interface BarAnalyzerState {
  // Document
  text: string
  title: string
  currentId: string | null  // null = new doc, string = editing saved
  isDirty: boolean
  status: DocStatus
  lastSavedAt: Date | null

  // Analysis
  result: AnalysisResult | null
  decorations: DecorationData[]
  settings: AnalyzerSettings
  isAnalyzing: boolean

  // UI
  activePanel: ActivePanel
  history: SavedAnalysis[]
  loadingHistory: boolean

  // Document actions
  setTitle: (title: string) => void
  setText: (text: string) => void
  markDirty: () => void
  createNew: () => void
  setStatus: (status: DocStatus) => void

  // Analysis actions
  setResult: (result: AnalysisResult) => void
  setDecorations: (decorations: DecorationData[]) => void
  updateSettings: (partial: Partial<AnalyzerSettings>) => void
  setAnalyzing: (analyzing: boolean) => void
  clearResult: () => void

  // Persistence actions
  save: () => Promise<void>
  loadSaved: (item: SavedAnalysis) => void
  deleteSaved: (id: string) => Promise<boolean>
  loadHistory: () => Promise<void>

  // UI actions
  setActivePanel: (panel: ActivePanel) => void
}

// ─── Store ───────────────────────────────────────────────────

export const useBarAnalyzerStore = create<BarAnalyzerState>()(
  persist(
    (set, get) => ({
      // Initial state
      text: '',
      title: '',
      currentId: null,
      isDirty: false,
      status: 'new' as DocStatus,
      lastSavedAt: null,

      result: null,
      decorations: [],
      settings: DEFAULTS,
      isAnalyzing: false,

      activePanel: 'editor' as ActivePanel,
      history: [],
      loadingHistory: false,

      // ── Document actions ─────────────────────────────────

      setTitle: (title) => set({ title, isDirty: true, status: get().currentId ? 'draft' : get().status }),

      setText: (text) => set({ text }),

      markDirty: () => {
        const { status } = get()
        if (status === 'saved' || status === 'new') {
          set({ isDirty: true, status: 'draft' })
        }
      },

      createNew: () => set({
        text: '',
        title: '',
        currentId: null,
        isDirty: false,
        status: 'new',
        lastSavedAt: null,
        result: null,
        decorations: [],
      }),

      setStatus: (status) => set({ status }),

      // ── Analysis actions ─────────────────────────────────

      setResult: (result) => set({
        result,
        decorations: result.decorations,
        isAnalyzing: false,
      }),

      setDecorations: (decorations) => set({ decorations }),

      updateSettings: (partial) =>
        set((state) => ({
          settings: { ...state.settings, ...partial },
        })),

      setAnalyzing: (isAnalyzing) => set({ isAnalyzing }),

      clearResult: () => set({ result: null, decorations: [], isAnalyzing: false }),

      // ── Persistence actions ──────────────────────────────

      save: async () => {
        const { text, title, result, currentId } = get()
        if (!text.trim() || !result) return

        set({ status: 'saving' })

        const body = {
          rawText: text,
          title: title.trim() || null,
          syllableData: result.verses.map((v) => ({
            text: v.text,
            syllables: v.syllables,
            words: v.words,
            rhymeEnd: v.rhymeEnd,
          })),
          rhymeScheme: result.rhymeScheme,
          totalBars: result.totalBars,
          avgSyllables: result.avgSyllables,
        }

        try {
          const isUpdate = !!currentId
          const res = await fetch('/api/tools/bar-analysis', {
            method: isUpdate ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(isUpdate ? { id: currentId, ...body } : body),
          })

          if (res.ok) {
            const saved = await res.json()
            set({
              currentId: saved.id,
              isDirty: false,
              status: 'saved',
              lastSavedAt: new Date(),
            })
          } else {
            set({ status: get().currentId ? 'draft' : 'new' })
          }
        } catch {
          set({ status: get().currentId ? 'draft' : 'new' })
        }
      },

      loadSaved: (item) => set({
        text: item.rawText,
        title: item.title || '',
        currentId: item.id,
        isDirty: false,
        status: 'saved',
        lastSavedAt: new Date(item.createdAt),
        result: null,
        decorations: [],
        activePanel: 'editor',
      }),

      deleteSaved: async (id) => {
        try {
          const res = await fetch('/api/tools/bar-analysis', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id }),
          })
          if (res.ok) {
            set((state) => ({
              history: state.history.filter((h) => h.id !== id),
              // If we deleted the currently loaded doc, reset
              ...(state.currentId === id ? {
                currentId: null,
                isDirty: false,
                status: 'new' as DocStatus,
                lastSavedAt: null,
              } : {}),
            }))
            return true
          }
        } catch { /* silent */ }
        return false
      },

      loadHistory: async () => {
        set({ loadingHistory: true })
        try {
          const res = await fetch('/api/tools/bar-analysis')
          if (res.ok) {
            const data = await res.json()
            set({ history: data })
          }
        } catch { /* silent */ }
        finally { set({ loadingHistory: false }) }
      },

      // ── UI actions ───────────────────────────────────────

      setActivePanel: (activePanel) => set({ activePanel }),
    }),
    {
      name: 'bar-analyzer-draft',
      partialize: (state) => ({
        text: state.text,
        title: state.title,
        currentId: state.currentId,
        settings: state.settings,
      }),
    },
  ),
)

// ════════════════════════════════════════════════════════════════
// Worker Manager — Handles Web Worker lifecycle
// ════════════════════════════════════════════════════════════════

let worker: Worker | null = null
let debounceTimer: ReturnType<typeof setTimeout> | null = null

export function initWorker(): void {
  if (typeof window === 'undefined') return
  if (worker) return

  try {
    worker = new Worker(
      new URL('@/lib/bar-analyzer/worker.ts', import.meta.url),
      { type: 'module' },
    )

    worker.onmessage = (event: MessageEvent<string>) => {
      try {
        const response: AnalyzeResponse = JSON.parse(event.data)
        if (response.type === 'result') {
          const result: AnalysisResult = {
            ...response.result,
            rhymeClusters: new Map(response.result.rhymeClusters),
            clusterColors: new Map(response.result.clusterColors),
          }
          useBarAnalyzerStore.getState().setResult(result)
        }
      } catch {
        useBarAnalyzerStore.getState().setAnalyzing(false)
      }
    }

    worker.onerror = () => {
      useBarAnalyzerStore.getState().setAnalyzing(false)
    }
  } catch {
    worker = null
  }
}

export function requestAnalysis(text: string): void {
  const store = useBarAnalyzerStore.getState()

  if (!text.trim()) {
    store.clearResult()
    return
  }

  if (debounceTimer) clearTimeout(debounceTimer)

  debounceTimer = setTimeout(() => {
    store.setAnalyzing(true)

    if (worker) {
      const message: AnalyzeRequest = {
        type: 'analyze',
        text,
        settings: store.settings,
      }
      worker.postMessage(JSON.stringify(message))
    } else {
      import('@/lib/bar-analyzer/analysis-pipeline').then(({ runAnalysis }) => {
        const result = runAnalysis(text, store.settings)
        store.setResult(result)
      })
    }
  }, 300)
}

export function destroyWorker(): void {
  if (debounceTimer) clearTimeout(debounceTimer)
  if (worker) {
    worker.terminate()
    worker = null
  }
}
