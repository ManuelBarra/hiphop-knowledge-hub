// ════════════════════════════════════════════════════════════════
// ProseMirror Plugin for Rhyme Highlighting
// Uses DecorationSet — ephemeral visual layer, no document mutation
// ════════════════════════════════════════════════════════════════

import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import type { DecorationData } from '@/lib/bar-analyzer/types'

// Plugin key for external access
const RHYME_HIGHLIGHT_KEY = new PluginKey('rhymeHighlight')

// Meta key for dispatching new decorations
const SET_DECORATIONS_META = 'setRhymeDecorations'

export interface RhymeHighlightOptions {
  decorations: DecorationData[]
}

export const RhymeHighlightExtension = Extension.create<RhymeHighlightOptions>({
  name: 'rhymeHighlight',

  addOptions() {
    return {
      decorations: [],
    }
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: RHYME_HIGHLIGHT_KEY,

        state: {
          init: () => DecorationSet.empty,

          apply: (tr, oldDecorations) => {
            // Check if new decorations were dispatched via meta
            const newDecorations = tr.getMeta(SET_DECORATIONS_META) as DecorationData[] | undefined

            if (newDecorations) {
              // Build fresh DecorationSet from analysis results
              const decorations = newDecorations
                .filter((d) => d.from >= 0 && d.to > d.from && d.to <= tr.doc.content.size)
                .map((d) =>
                  Decoration.inline(d.from, d.to, {
                    style: `background-color: ${d.color}30; color: ${d.color}; border-radius: 3px; padding: 0 1px;`,
                    class: `rhyme-highlight rhyme-${d.type}`,
                  })
                )

              return DecorationSet.create(tr.doc, decorations)
            }

            // If document changed, map existing decorations to new positions
            if (tr.docChanged) {
              return oldDecorations.map(tr.mapping, tr.doc)
            }

            return oldDecorations
          },
        },

        props: {
          decorations(state) {
            return RHYME_HIGHLIGHT_KEY.getState(state) as DecorationSet
          },
        },
      }),
    ]
  },
})

/**
 * Dispatch new decorations to the editor
 * Call this from outside React when analysis completes
 */
export function dispatchDecorations(
  editor: { view: { dispatch: (tr: unknown) => void; state: { tr: { setMeta: (key: string, value: unknown) => unknown } } } } | null,
  decorations: DecorationData[],
): void {
  if (!editor) return

  const { view } = editor as { view: { dispatch: (tr: { setMeta: (key: string, value: unknown) => unknown }) => void; state: { tr: { setMeta: (key: string, value: unknown) => unknown } } } }
  const tr = view.state.tr.setMeta(SET_DECORATIONS_META, decorations)
  view.dispatch(tr as unknown as { setMeta: (key: string, value: unknown) => unknown })
}

export { SET_DECORATIONS_META, RHYME_HIGHLIGHT_KEY }
