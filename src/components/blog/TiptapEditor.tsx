'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import {
  TextB,
  TextItalic,
  TextStrikethrough,
  TextHOne,
  TextHTwo,
  ListBullets,
  ListNumbers,
  Quotes,
  CodeBlock,
  Minus
} from '@phosphor-icons/react'

interface TiptapEditorProps {
  content: string
  onChange: (html: string) => void
}

const ToolbarButton = ({ 
  onClick, 
  isActive = false, 
  children, 
  title 
}: { 
  onClick: () => void, 
  isActive?: boolean, 
  children: React.ReactNode, 
  title: string 
}) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    className={`p-2 rounded-lg transition-colors ${
      isActive 
        ? 'bg-[var(--surface-overlay)] text-[var(--accent)] border border-[var(--border-strong)]' 
        : 'text-[var(--content-secondary)] hover:bg-[var(--surface-overlay)] hover:text-[var(--content-primary)] border border-transparent'
    }`}
  >
    {children}
  </button>
)

export default function TiptapEditor({ content, onChange }: TiptapEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Placeholder.configure({
        placeholder: 'Empieza a escribir tu conocimiento aquí...',
        emptyEditorClass: 'is-editor-empty',
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none focus:outline-none min-h-[400px] p-4 text-[var(--content-primary)] font-light',
      },
    },
  })

  if (!editor) {
    return null
  }

  return (
    <div className="w-full bg-[var(--surface-raised)] border border-[var(--border-default)] rounded-lg overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 border-b border-[var(--border-default)] bg-[var(--surface-base)]">
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
          title="Negrita"
        >
          <TextB size={18} weight={editor.isActive('bold') ? 'bold' : 'regular'} />
        </ToolbarButton>
        
        <ToolbarButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
          title="Cursiva"
        >
          <TextItalic size={18} weight={editor.isActive('italic') ? 'bold' : 'regular'} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive('strike')}
          title="Tachado"
        >
          <TextStrikethrough size={18} weight={editor.isActive('strike') ? 'bold' : 'regular'} />
        </ToolbarButton>

        <div className="w-px h-6 bg-[var(--border-default)] mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          isActive={editor.isActive('heading', { level: 1 })}
          title="Título Principal (H1)"
        >
          <TextHOne size={18} weight={editor.isActive('heading', { level: 1 }) ? 'bold' : 'regular'} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          isActive={editor.isActive('heading', { level: 2 })}
          title="Subtítulo (H2)"
        >
          <TextHTwo size={18} weight={editor.isActive('heading', { level: 2 }) ? 'bold' : 'regular'} />
        </ToolbarButton>

        <div className="w-px h-6 bg-[var(--border-default)] mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
          title="Lista de viñetas"
        >
          <ListBullets size={18} weight={editor.isActive('bulletList') ? 'bold' : 'regular'} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
          title="Lista numerada"
        >
          <ListNumbers size={18} weight={editor.isActive('orderedList') ? 'bold' : 'regular'} />
        </ToolbarButton>

        <div className="w-px h-6 bg-[var(--border-default)] mx-1" />

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive('blockquote')}
          title="Cita"
        >
          <Quotes size={18} weight={editor.isActive('blockquote') ? 'fill' : 'regular'} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          isActive={editor.isActive('codeBlock')}
          title="Bloque de código"
        >
          <CodeBlock size={18} weight={editor.isActive('codeBlock') ? 'bold' : 'regular'} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          title="Línea separadora"
        >
          <Minus size={18} />
        </ToolbarButton>
      </div>

      {/* Editor Content */}
      <div className="flex-1 bg-[var(--surface-raised)] cursor-text" onClick={() => editor.commands.focus()}>
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}
