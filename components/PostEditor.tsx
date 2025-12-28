'use client'

import { Editor, EditorContent } from '@tiptap/react'
import { Platform } from '@/components/EditorContainer'
import Toolbar from './Toolbar'
import ToneSelector from './ToneSelector'
import { Copy, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PostEditorProps {
  editor: Editor | null
  platform: Platform
  date: string
  characterCount: number
  maxCharacters: number
  onEmojiClick: () => void
  onBlocksClick: () => void
  onChecklistClick: () => void
  onAIClick: () => void
  onCopyLinkedIn: () => void
  onCopyFacebook: () => void
  onCopyPlain: () => void
  onCopyUnicode: () => void
}

export default function PostEditor({
  editor,
  platform,
  date,
  characterCount,
  maxCharacters,
  onEmojiClick,
  onBlocksClick,
  onChecklistClick,
  onAIClick,
  onCopyLinkedIn,
  onCopyFacebook,
  onCopyPlain,
  onCopyUnicode,
}: PostEditorProps) {
  if (!editor) {
    return <div className="bg-[var(--color-surface)] rounded-lg shadow-soft p-8 text-text">Chargement de l'éditeur...</div>
  }

  return (
    <div className="bg-[var(--color-surface)] rounded-xl shadow-soft border border-border">
      {/* Header */}
      <div className="bg-[var(--color-surface)] border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
            <span className="text-base">in</span>
            {platform === 'linkedin' ? 'LinkedIn' : 'Facebook'}
          </div>
          <ToneSelector
            onToneChange={(tone) => {
              const editorElement = document.querySelector('.ProseMirror')
              if (editorElement) {
                editorElement.classList.remove('tone-sobre', 'tone-inspirant', 'tone-storytelling', 'tone-punchy', 'tone-premium')
                editorElement.classList.add(`tone-${tone}`)
              }
            }}
          />
        </div>
        <div className="text-sm text-text-secondary">{date}</div>
      </div>

      {/* Toolbar */}
      <Toolbar editor={editor} />

      {/* Editor Content */}
      <div className="px-6 py-5">
        <div className="tiptap-wrapper">
          {editor && <EditorContent editor={editor} />}
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="border-t border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onEmojiClick}
            className="p-1.5 text-text-secondary hover:text-text hover:bg-black/5 rounded transition-colors"
            title="Emojis"
          >
            <span className="text-lg">#</span>
          </button>
          <button
            onClick={onBlocksClick}
            className="p-1.5 text-text-secondary hover:text-text hover:bg-black/5 rounded transition-colors"
            title="Blocs"
          >
            <span className="text-lg">@</span>
          </button>
          <button
            onClick={onAIClick}
            className="p-1.5 text-text-secondary hover:text-text hover:bg-black/5 rounded transition-colors"
            title="IA"
          >
            <Sparkles className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-sm text-text">{characterCount}</span>
            <span className="text-sm text-text-secondary">/{maxCharacters}</span>
          </div>
          <div className="w-32 h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-text-secondary transition-all"
              style={{ width: `${Math.min((characterCount / maxCharacters) * 100, 100)}%` }}
            />
          </div>
          <button
            onClick={onChecklistClick}
            className="px-3 py-1.5 text-sm text-text hover:bg-black/5 rounded transition-colors"
          >
            Checklist
          </button>
          <div className="flex items-center gap-2">
            <button 
              onClick={onCopyUnicode}
              className="px-4 py-2 bg-transparent text-text rounded-xl text-sm font-medium hover:bg-black/5 transition-colors flex items-center gap-2 border border-border"
              title="Copier avec mise en forme Unicode (gras/italique)"
            >
              <Copy className="w-4 h-4" strokeWidth={1.5} />
              Copier (Unicode)
            </button>
            <button 
              onClick={onCopyPlain}
              className="px-4 py-2 bg-transparent text-text rounded-xl text-sm font-medium hover:bg-black/5 transition-colors flex items-center gap-2 border border-border"
              title="Copier en texte brut"
            >
              <Copy className="w-4 h-4" strokeWidth={1.5} />
              Copier (texte brut)
            </button>
            <button className="px-4 py-2 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-xl text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L6 12zm0 0h2.25M6 12h13.5" />
              </svg>
              Publier
            </button>
          </div>
        </div>
      </div>

      {/* Conseils de rédaction */}
      <div className="mt-6 px-6 pb-6">
        <div className="bg-[var(--color-tips-bg)] rounded-xl border border-[var(--color-border)] p-5">
          <h3 className="text-base font-medium text-[var(--color-text-dark)] mb-3">Conseils de rédaction</h3>
          <ul className="space-y-2 text-sm text-[var(--color-text)]">
            <li className="flex items-start gap-2">
              <span className="text-[var(--color-accent)] mt-1">•</span>
              <span>Commencez par une accroche forte pour capter l'attention</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[var(--color-accent)] mt-1">•</span>
              <span>Utilisez des espaces et des sauts de ligne pour aérer votre texte</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[var(--color-accent)] mt-1">•</span>
              <span>Terminez par un appel à l'action ou une question engageante</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[var(--color-accent)] mt-1">•</span>
              <span>LinkedIn : 3 à 5 hashtags pertinents en fin de post</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
