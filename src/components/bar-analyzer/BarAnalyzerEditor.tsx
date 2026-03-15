'use client'

// ════════════════════════════════════════════════════════════════
// Bar Analyzer Editor — Tiptap with DecorationSet highlighting
// Exposes setContent via ref for loading saved analyses
// ════════════════════════════════════════════════════════════════

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { RhymeHighlightExtension, SET_DECORATIONS_META } from './RhymeHighlightExtension'
import { useBarAnalyzerStore } from '@/stores/bar-analyzer-store'
import { requestAnalysis } from '@/stores/bar-analyzer-store'
import type { DecorationData } from '@/lib/bar-analyzer/types'

export interface BarAnalyzerEditorHandle {
  setContent: (text: string) => void
  focus: () => void
}

export const BarAnalyzerEditor = forwardRef<BarAnalyzerEditorHandle>(
  function BarAnalyzerEditor(_props, ref) {
    const decorations = useBarAnalyzerStore((s) => s.decorations)
    const prevDecorationsRef = useRef<DecorationData[]>([])

    const editor = useEditor({
      extensions: [
        StarterKit.configure({
          heading: false,
          bold: false,
          italic: false,
          strike: false,
          code: false,
          codeBlock: false,
          blockquote: false,
          bulletList: false,
          orderedList: false,
          listItem: false,
          horizontalRule: false,
        }),
        Placeholder.configure({
          placeholder: 'Escribe tus letras aquí...\n\nCada línea = un verso\nMáx. recomendado: 24 versos',
        }),
        RhymeHighlightExtension,
      ],
      editorProps: {
        attributes: {
          class: 'bar-analyzer-editor',
          'aria-label': 'Editor de barras',
          spellcheck: 'false',
        },
      },
      onUpdate: ({ editor: ed }) => {
        const text = ed.state.doc.textContent ? getPlainText(ed) : ''

        const store = useBarAnalyzerStore.getState()
        store.setText(text)
        store.markDirty()
        requestAnalysis(text)
      },
      immediatelyRender: false,
    })

    // Expose imperative methods
    useImperativeHandle(ref, () => ({
      setContent: (text: string) => {
        if (!editor) return
        const lines = text.split('\n')
        const content = lines.map((line) => ({
          type: 'paragraph' as const,
          content: line ? [{ type: 'text' as const, text: line }] : [],
        }))
        editor.commands.setContent({ type: 'doc', content })
      },
      focus: () => {
        editor?.commands.focus()
      },
    }))

    // Dispatch decorations to ProseMirror when they change
    useEffect(() => {
      if (!editor || !editor.view) return
      if (decorations === prevDecorationsRef.current) return
      prevDecorationsRef.current = decorations

      const { view } = editor
      const tr = view.state.tr.setMeta(SET_DECORATIONS_META, decorations)
      view.dispatch(tr)
    }, [editor, decorations])

    return (
      <div className="relative flex-1 min-h-[260px] sm:min-h-[360px] lg:min-h-0 bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-2xl overflow-y-auto overflow-x-hidden focus-within:border-[var(--border-strong)] transition-colors">
        <EditorContent
          editor={editor}
          className="h-full [&_.tiptap]:h-full [&_.tiptap]:min-h-[260px] sm:[&_.tiptap]:min-h-[360px] lg:[&_.tiptap]:min-h-full [&_.tiptap]:outline-none [&_.tiptap]:p-5"
        />
        <style jsx global>{`
          .bar-analyzer-editor {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
            font-size: 13px;
            line-height: 1.7;
            color: var(--content-secondary);
            caret-color: var(--content-secondary);
          }
          .bar-analyzer-editor p {
            margin: 0;
          }
          .bar-analyzer-editor p.is-editor-empty:first-child::before {
            content: attr(data-placeholder);
            color: var(--content-muted);
            float: left;
            height: 0;
            pointer-events: none;
            white-space: pre-wrap;
          }
          .rhyme-highlight {
            transition: background-color 0.3s ease;
          }
          @media (prefers-reduced-motion: reduce) {
            .rhyme-highlight {
              transition: none;
            }
          }
        `}</style>
      </div>
    )
  },
)

function getPlainText(editor: ReturnType<typeof useEditor>): string {
  if (!editor) return ''
  const lines: string[] = []
  editor.state.doc.forEach((node) => {
    lines.push(node.textContent || '')
  })
  return lines.join('\n')
}
