'use client'

import { Editor } from '@tiptap/react'
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  Heading1,
  Heading2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Indent,
  Outdent,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface ToolbarProps {
  editor: Editor
}

export default function Toolbar({ editor }: ToolbarProps) {
  if (!editor) {
    return null
  }

  const buttonClass = (isActive: boolean) =>
    cn(
      'p-1.5 rounded transition-colors',
      'hover:bg-black/5',
      isActive ? 'bg-black/8 text-text' : 'text-text-secondary'
    )

  return (
    <div className="border-b border-border px-4 py-2 flex items-center gap-0.5 flex-wrap bg-[var(--color-surface)]/50">
      {/* Text Formatting */}
      <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
          className={buttonClass(editor.isActive('bold'))}
          title="Gras"
        >
          <Bold className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          className={buttonClass(editor.isActive('italic'))}
          title="Italique"
        >
          <Italic className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={buttonClass(editor.isActive('underline'))}
          title="Souligné"
        >
          <Underline className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editor.can().chain().focus().toggleStrike().run()}
          className={buttonClass(editor.isActive('strike'))}
          title="Barré"
        >
          <Strikethrough className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          className={buttonClass(editor.isActive('highlight'))}
          title="Surlignage"
        >
          <Highlighter className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Headings */}
      <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-2">
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={buttonClass(editor.isActive('heading', { level: 1 }))}
          title="Titre 1"
        >
          <Heading1 className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={buttonClass(editor.isActive('heading', { level: 2 }))}
          title="Titre 2"
        >
          <Heading2 className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={buttonClass(editor.isActive('paragraph'))}
          title="Paragraphe"
        >
          <span className="text-xs font-medium">P</span>
        </button>
      </div>

      {/* Alignment */}
      <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-2">
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={buttonClass(editor.isActive({ textAlign: 'left' }))}
          title="Aligner à gauche"
        >
          <AlignLeft className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={buttonClass(editor.isActive({ textAlign: 'center' }))}
          title="Centrer"
        >
          <AlignCenter className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={buttonClass(editor.isActive({ textAlign: 'right' }))}
          title="Aligner à droite"
        >
          <AlignRight className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Lists */}
      <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-2">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={buttonClass(editor.isActive('bulletList'))}
          title="Liste à puces"
        >
          <List className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={buttonClass(editor.isActive('orderedList'))}
          title="Liste numérotée"
        >
          <ListOrdered className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={buttonClass(editor.isActive('blockquote'))}
          title="Citation"
        >
          <Quote className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Indent */}
      <div className="flex items-center gap-0.5 border-r border-border pr-2 mr-2">
        <button
          onClick={() => {
            if (editor.isActive('bulletList') || editor.isActive('orderedList')) {
              editor.chain().focus().liftListItem('listItem').run()
            }
          }}
          disabled={!editor.can().chain().focus().liftListItem('listItem').run()}
          className={cn(buttonClass(false), 'disabled:opacity-40 disabled:cursor-not-allowed')}
          title="Diminuer l'indentation"
        >
          <Outdent className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => {
            if (editor.isActive('bulletList') || editor.isActive('orderedList')) {
              editor.chain().focus().sinkListItem('listItem').run()
            }
          }}
          disabled={!editor.can().chain().focus().sinkListItem('listItem').run()}
          className={cn(buttonClass(false), 'disabled:opacity-40 disabled:cursor-not-allowed')}
          title="Augmenter l'indentation"
        >
          <Indent className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Undo/Redo */}
      <div className="flex items-center gap-0.5">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
          className={cn(buttonClass(false), 'disabled:opacity-40 disabled:cursor-not-allowed')}
          title="Annuler"
        >
          <Undo className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
          className={cn(buttonClass(false), 'disabled:opacity-40 disabled:cursor-not-allowed')}
          title="Refaire"
        >
          <Redo className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
