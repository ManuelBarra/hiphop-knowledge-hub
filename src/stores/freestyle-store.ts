import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  FreestyleMode,
  FreestyleStatus,
  RoundConfig,
  FreestyleWord,
  FreestyleTheme,
  CharacterPair,
  FreestyleObject,
  FreestyleWordCategory,
} from '@/types'
import { getWordsByDifficulty } from '@/data/freestyle/words'
import { getRandomTheme } from '@/data/freestyle/themes'
import { getRandomCharacterPair } from '@/data/freestyle/characters'
import { getRandomObject } from '@/data/freestyle/objects'
import { getRoundTypeInfo } from '@/data/freestyle/rounds'
import { selectWeightedWord } from '@/lib/freestyle/word-selector'

// ─────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────

interface FreestyleState {
  // Session config
  mode: FreestyleMode
  rounds: RoundConfig[]
  beatId: string | null

  // Session runtime
  status: FreestyleStatus
  currentRoundIndex: number
  currentWord: FreestyleWord | null
  currentTheme: FreestyleTheme | null
  currentCharacter: CharacterPair | null
  currentObject: FreestyleObject | null
  coinTossResult: 'A' | 'B' | null
  wordsUsed: Set<string>
  lastWordCategory: FreestyleWordCategory | null
  totalElapsed: number

  // Persisted prefs
  lastBeatId: string | null
  lastMode: FreestyleMode
  volume: number
}

interface FreestyleActions {
  // Config
  setMode: (mode: FreestyleMode) => void
  setBeatId: (id: string | null) => void
  setRounds: (rounds: RoundConfig[]) => void
  addRound: (round: RoundConfig) => void
  removeRound: (index: number) => void
  moveRound: (from: number, to: number) => void

  // Session lifecycle
  startSession: () => void
  startCountdown: () => void
  startPlaying: () => void
  pause: () => void
  resume: () => void
  nextRound: () => void
  finishSession: () => void
  reset: () => void

  // Round mechanics
  nextWord: () => void
  coinToss: () => void
  setVolume: (vol: number) => void

  // Helpers
  getCurrentRound: () => RoundConfig | null
}

type FreestyleStore = FreestyleState & FreestyleActions

// ─────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────

function generateRoundContent(round: RoundConfig) {
  const info = getRoundTypeInfo(round.type)

  return {
    theme: info.hasTheme ? getRandomTheme() : null,
    character: info.hasCharacter ? getRandomCharacterPair() : null,
    object: info.hasObject ? getRandomObject() : null,
  }
}

// ─────────────────────────────────────────────────
// STORE
// ─────────────────────────────────────────────────

export const useFreestyleStore = create<FreestyleStore>()(
  persist(
    (set, get) => ({
      // Initial state
      mode: 'solo',
      rounds: [],
      beatId: null,
      status: 'idle',
      currentRoundIndex: 0,
      currentWord: null,
      currentTheme: null,
      currentCharacter: null,
      currentObject: null,
      coinTossResult: null,
      wordsUsed: new Set<string>(),
      lastWordCategory: null,
      totalElapsed: 0,
      lastBeatId: null,
      lastMode: 'solo',
      volume: 0.8,

      // ── Config ──

      setMode: (mode) => set({ mode }),

      setBeatId: (id) => set({ beatId: id }),

      setRounds: (rounds) => set({ rounds }),

      addRound: (round) => set((s) => ({ rounds: [...s.rounds, round] })),

      removeRound: (index) =>
        set((s) => ({
          rounds: s.rounds.filter((_, i) => i !== index),
        })),

      moveRound: (from, to) =>
        set((s) => {
          const rounds = [...s.rounds]
          const [moved] = rounds.splice(from, 1)
          rounds.splice(to, 0, moved)
          return { rounds }
        }),

      // ── Session lifecycle ──

      startSession: () => {
        const { mode, beatId } = get()
        set({
          status: 'configuring',
          lastMode: mode,
          lastBeatId: beatId,
          currentRoundIndex: 0,
          wordsUsed: new Set(),
          lastWordCategory: null,
          totalElapsed: 0,
          coinTossResult: null,
        })
      },

      startCountdown: () => set({ status: 'countdown' }),

      startPlaying: () => {
        const { rounds, currentRoundIndex } = get()
        const round = rounds[currentRoundIndex]
        if (!round) return

        const content = generateRoundContent(round)
        const info = getRoundTypeInfo(round.type)

        // Generate first word if needed
        let firstWord: FreestyleWord | null = null
        if (info.hasWords) {
          const difficulty = round.type === 'word-easy' ? 'easy' : 'hard'
          const available = getWordsByDifficulty(difficulty as 'easy' | 'hard')
          firstWord = selectWeightedWord(available, new Set(), null)
        }

        set({
          status: 'playing',
          currentTheme: content.theme,
          currentCharacter: content.character,
          currentObject: content.object,
          currentWord: firstWord,
          lastWordCategory: firstWord?.category ?? null,
        })

        if (firstWord) {
          set((s) => {
            const newUsed = new Set(s.wordsUsed)
            newUsed.add(firstWord!.word)
            return { wordsUsed: newUsed }
          })
        }
      },

      pause: () => set({ status: 'paused' }),

      resume: () => set({ status: 'playing' }),

      nextRound: () => {
        const { currentRoundIndex, rounds } = get()
        const nextIndex = currentRoundIndex + 1

        if (nextIndex >= rounds.length) {
          get().finishSession()
          return
        }

        const round = rounds[nextIndex]
        const content = generateRoundContent(round)
        const info = getRoundTypeInfo(round.type)

        let firstWord: FreestyleWord | null = null
        if (info.hasWords) {
          const difficulty = round.type === 'word-easy' ? 'easy' : 'hard'
          const available = getWordsByDifficulty(difficulty as 'easy' | 'hard')
          firstWord = selectWeightedWord(available, get().wordsUsed, get().lastWordCategory)
        }

        set({
          status: 'between-rounds',
          currentRoundIndex: nextIndex,
          currentTheme: content.theme,
          currentCharacter: content.character,
          currentObject: content.object,
          currentWord: firstWord,
          lastWordCategory: firstWord?.category ?? get().lastWordCategory,
        })

        if (firstWord) {
          set((s) => {
            const newUsed = new Set(s.wordsUsed)
            newUsed.add(firstWord!.word)
            return { wordsUsed: newUsed }
          })
        }
      },

      finishSession: () => set({ status: 'finished' }),

      reset: () =>
        set({
          status: 'idle',
          currentRoundIndex: 0,
          currentWord: null,
          currentTheme: null,
          currentCharacter: null,
          currentObject: null,
          coinTossResult: null,
          wordsUsed: new Set(),
          lastWordCategory: null,
          totalElapsed: 0,
        }),

      // ── Round mechanics ──

      nextWord: () => {
        const { rounds, currentRoundIndex, wordsUsed, lastWordCategory } = get()
        const round = rounds[currentRoundIndex]
        if (!round) return

        const info = getRoundTypeInfo(round.type)

        if (info.hasWords) {
          const difficulty = round.type === 'word-easy' ? 'easy' : 'hard'
          const available = getWordsByDifficulty(difficulty as 'easy' | 'hard')
          const word = selectWeightedWord(available, wordsUsed, lastWordCategory)

          if (word) {
            const newUsed = new Set(wordsUsed)
            newUsed.add(word.word)
            set({
              currentWord: word,
              wordsUsed: newUsed,
              lastWordCategory: word.category,
            })
          }
        }

        if (info.hasObject) {
          set({ currentObject: getRandomObject() })
        }
      },

      coinToss: () => {
        // Statistically, rapper A wins ~58% of coin tosses in battles
        const result = Math.random() < 0.58 ? 'A' : 'B'
        set({ coinTossResult: result as 'A' | 'B' })
      },

      setVolume: (vol) => set({ volume: vol }),

      // ── Helpers ──

      getCurrentRound: () => {
        const { rounds, currentRoundIndex } = get()
        return rounds[currentRoundIndex] ?? null
      },
    }),
    {
      name: 'freestyle-trainer-prefs',
      partialize: (state) => ({
        lastBeatId: state.lastBeatId,
        lastMode: state.lastMode,
        volume: state.volume,
        // Don't persist: rounds, status, words, etc (session-specific)
      }),
    }
  )
)
