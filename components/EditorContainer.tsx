'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import TopBar from '@/components/TopBar'
import PostEditor from '@/components/PostEditor'
import EmojiPanel from '@/components/EmojiPanel'
import SavedBlocks from '@/components/SavedBlocks'
import Checklist from '@/components/Checklist'
import AIPanel from '@/components/AIPanel'
import { tiptapJsonToUnicodeText } from '@/lib/tiptapToUnicode'

export type Platform = 'linkedin' | 'facebook'

export default function EditorContainer() {
  const [platform, setPlatform] = useState<Platform>('linkedin')
  const [showEmojiPanel, setShowEmojiPanel] = useState(false)
  const [showBlocksPanel, setShowBlocksPanel] = useState(false)
  const [showChecklist, setShowChecklist] = useState(false)
  const [showAIPanel, setShowAIPanel] = useState(false)
  const [characterCount, setCharacterCount] = useState(0)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2],
        },
      }),
      Highlight,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      Placeholder.configure({
        placeholder: 'Commencez à écrire votre post...',
      }),
    ],
    content: '',
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const text = editor.getText()
      setCharacterCount(text.length)
    },
  })

  const maxCharacters = platform === 'linkedin' ? 3000 : 63206

  const handleCopy = async (format: 'linkedin' | 'facebook' | 'plain') => {
    if (!editor) return

    const html = editor.getHTML()
    let text = ''

    if (format === 'plain') {
      text = editor.getText()
    } else {
      // Convert HTML to platform-specific format
      text = convertToPlatformFormat(html, format)
    }

    await navigator.clipboard.writeText(text)
    alert(`Contenu copié en format ${format === 'plain' ? 'texte brut' : format}!`)
  }

  const handleCopyUnicode = async () => {
    if (!editor) return

    try {
      const doc = editor.getJSON() as any
      const unicodeText = tiptapJsonToUnicodeText(doc)
      await navigator.clipboard.writeText(unicodeText)
      alert('Contenu copié avec mise en forme Unicode (gras/italique préservés)!')
    } catch (error) {
      console.error('Error copying Unicode text:', error)
      alert('Erreur lors de la copie Unicode')
    }
  }

  const convertToPlatformFormat = (html: string, platform: Platform): string => {
    // Simple conversion - in production, use a proper HTML parser
    let text = html
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '$1\n\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '$1\n\n')
      .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, platform === 'linkedin' ? '$1'.toUpperCase() : '$1')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, platform === 'linkedin' ? '_$1_' : '$1')
      .replace(/<u[^>]*>(.*?)<\/u>/gi, '$1')
      .replace(/<mark[^>]*>(.*?)<\/mark>/gi, '$1')
      .replace(/<s[^>]*>(.*?)<\/s>/gi, '$1')
      .replace(/<ul[^>]*>(.*?)<\/ul>/gi, '$1')
      .replace(/<ol[^>]*>(.*?)<\/ol>/gi, '$1')
      .replace(/<li[^>]*>(.*?)<\/li>/gi, '• $1\n')
      .replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gi, '"$1"')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n\n\n+/g, '\n\n')
      .trim()

    return text
  }

  const insertTextAtCursor = (text: string) => {
    if (!editor) return
    editor.chain().focus().insertContent(text).run()
  }

  return (
    <div className="min-h-screen bg-bg">
      <TopBar
        platform={platform}
        onPlatformChange={setPlatform}
        characterCount={characterCount}
        maxCharacters={maxCharacters}
        onCopy={() => handleCopy(platform)}
      />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Platform Selection Section */}
        <div className="mb-5">
          <div className="flex items-center gap-4">
            <span className="text-text font-medium text-sm">Publier sur :</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPlatform('linkedin')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  platform === 'linkedin'
                    ? 'bg-[var(--color-accent)] text-[var(--color-surface)] border-[var(--color-accent)]'
                    : 'bg-transparent text-text border-border hover:bg-[var(--color-surface)]/30'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-base">in</span>
                  LinkedIn
                </span>
              </button>
              <button
                onClick={() => setPlatform('facebook')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  platform === 'facebook'
                    ? 'bg-[var(--color-accent)] text-[var(--color-surface)] border-[var(--color-accent)]'
                    : 'bg-transparent text-text border-border hover:bg-[var(--color-surface)]/30'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <span className="text-base">f</span>
                  Facebook
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Main Editor Area */}
          <div className="flex-1">
            <PostEditor
              editor={editor}
              platform={platform}
              date={format(new Date(), 'EEEE d MMMM yyyy', { locale: fr })}
              characterCount={characterCount}
              maxCharacters={maxCharacters}
              onEmojiClick={() => setShowEmojiPanel(!showEmojiPanel)}
              onBlocksClick={() => setShowBlocksPanel(!showBlocksPanel)}
              onChecklistClick={() => setShowChecklist(!showChecklist)}
              onAIClick={() => setShowAIPanel(!showAIPanel)}
              onCopyLinkedIn={() => handleCopy('linkedin')}
              onCopyFacebook={() => handleCopy('facebook')}
              onCopyPlain={() => handleCopy('plain')}
              onCopyUnicode={handleCopyUnicode}
            />
          </div>

          {/* Side Panels */}
          <div className="w-80 space-y-4">
            {showEmojiPanel && (
              <EmojiPanel
                onClose={() => setShowEmojiPanel(false)}
                onInsert={(emoji) => insertTextAtCursor(emoji)}
              />
            )}
            {showBlocksPanel && (
              <SavedBlocks
                onClose={() => setShowBlocksPanel(false)}
                onInsert={(text) => insertTextAtCursor(text)}
              />
            )}
            {showChecklist && (
              <Checklist
                onClose={() => setShowChecklist(false)}
              />
            )}
          </div>
        </div>
      </div>

      {/* AI Panel Drawer */}
      {showAIPanel && (
        <AIPanel
          editor={editor}
          onClose={() => setShowAIPanel(false)}
          onApply={(text) => {
            if (editor) {
              editor.commands.setContent(text)
            }
          }}
        />
      )}
    </div>
  )
}
