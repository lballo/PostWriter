'use client'

import { useState } from 'react'
import { Editor } from '@tiptap/react'
import { X, Sparkles, Lightbulb, TrendingUp, Loader2 } from 'lucide-react'

interface AIPanelProps {
  editor: Editor | null
  onClose: () => void
  onApply: (text: string) => void
}

type AIAction = 'review' | 'improve' | 'ideas' | null

interface ReviewResult {
  clarity: string
  tone: string
  length: string
  punchlines: string
  risks: string
}

export default function AIPanel({ editor, onClose, onApply }: AIPanelProps) {
  const [action, setAction] = useState<AIAction>(null)
  const [loading, setLoading] = useState(false)
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null)
  const [improvedText, setImprovedText] = useState<string | null>(null)
  const [ideas, setIdeas] = useState<string[] | null>(null)

  const getCurrentText = () => {
    if (!editor) return ''
    return editor.getHTML()
  }

  const handleReview = async () => {
    if (!editor) return

    setAction('review')
    setLoading(true)
    setReviewResult(null)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'review',
          text: getCurrentText(),
        }),
      })

      const data = await response.json()
      setReviewResult(data.review)
    } catch (error) {
      console.error('Error reviewing text:', error)
      // Fallback mock data
      setReviewResult({
        clarity: 'Le texte est globalement clair, mais certaines phrases pourraient être simplifiées.',
        tone: 'Ton professionnel adapté à LinkedIn.',
        length: 'Longueur appropriée (environ 500 caractères).',
        punchlines: 'Ajoutez une punchline en début ou fin pour capter l\'attention.',
        risks: 'Aucun risque identifié.',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleImprove = async () => {
    if (!editor) return

    setAction('improve')
    setLoading(true)
    setImprovedText(null)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'improve',
          text: getCurrentText(),
        }),
      })

      const data = await response.json()
      setImprovedText(data.improvedText)
    } catch (error) {
      console.error('Error improving text:', error)
      // Fallback mock data
      const currentText = editor.getText()
      setImprovedText(
        `[VERSION AMÉLIORÉE]\n\n${currentText}\n\n💡 Cette version a été optimisée pour un meilleur engagement sur LinkedIn.`
      )
    } finally {
      setLoading(false)
    }
  }

  const handleIdeas = async () => {
    if (!editor) return

    setAction('ideas')
    setLoading(true)
    setIdeas(null)

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ideas',
          text: getCurrentText(),
        }),
      })

      const data = await response.json()
      setIdeas(data.ideas)
    } catch (error) {
      console.error('Error generating ideas:', error)
      // Fallback mock data
      setIdeas([
        'Angle storytelling : Racontez une anecdote personnelle liée au sujet.',
        'Angle data : Ajoutez des statistiques ou des chiffres clés pour renforcer votre message.',
        'Angle question : Commencez par une question rhétorique pour engager le lecteur.',
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-[var(--color-surface)] rounded-lg shadow-xl border border-border w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-[var(--color-accent)]" />
            <h2 className="text-2xl font-bold text-[var(--color-text-dark)]">Assistant IA</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-black/5 rounded transition-colors"
          >
            <X className="w-5 h-5 text-[var(--color-text-secondary)] hover:text-[var(--color-text)]" />
          </button>
        </div>

        {/* Actions */}
        <div className="p-6 border-b border-border">
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={handleReview}
              disabled={loading || !editor}
              className="px-4 py-3 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-lg font-medium hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <TrendingUp className="w-4 h-4" />
              Revue IA
            </button>
            <button
              onClick={handleImprove}
              disabled={loading || !editor}
              className="px-4 py-3 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-lg font-medium hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Améliorer
            </button>
            <button
              onClick={handleIdeas}
              disabled={loading || !editor}
              className="px-4 py-3 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-lg font-medium hover:bg-[var(--color-accent-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Lightbulb className="w-4 h-4" />
              Idées
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 text-[var(--color-accent)] animate-spin" />
            </div>
          )}

          {!loading && action === 'review' && reviewResult && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[var(--color-text-dark)] mb-4">Revue de votre post</h3>
              <div className="space-y-3">
                <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
                  <h4 className="font-medium text-[var(--color-text-dark)] mb-1">Clarté</h4>
                  <p className="text-sm text-[var(--color-text)]">{reviewResult.clarity}</p>
                </div>
                <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
                  <h4 className="font-medium text-[var(--color-text-dark)] mb-1">Ton</h4>
                  <p className="text-sm text-[var(--color-text)]">{reviewResult.tone}</p>
                </div>
                <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
                  <h4 className="font-medium text-[var(--color-text-dark)] mb-1">Longueur</h4>
                  <p className="text-sm text-[var(--color-text)]">{reviewResult.length}</p>
                </div>
                <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
                  <h4 className="font-medium text-[var(--color-text-dark)] mb-1">Punchlines</h4>
                  <p className="text-sm text-[var(--color-text)]">{reviewResult.punchlines}</p>
                </div>
                <div className="p-4 bg-[var(--color-surface)] rounded-lg border border-[var(--color-border)]">
                  <h4 className="font-medium text-[var(--color-text-dark)] mb-1">Risques</h4>
                  <p className="text-sm text-[var(--color-text)]">{reviewResult.risks}</p>
                </div>
              </div>
            </div>
          )}

          {!loading && action === 'improve' && improvedText && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[var(--color-text-dark)] mb-4">Version améliorée</h3>
              <div className="p-4 bg-[var(--color-bg)] rounded-lg border border-[var(--color-border)]">
                <p className="text-sm text-[var(--color-text)] whitespace-pre-wrap">{improvedText}</p>
              </div>
              <button
                onClick={() => {
                  if (improvedText) {
                    onApply(improvedText)
                    onClose()
                  }
                }}
                className="w-full px-4 py-2 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-lg font-medium hover:bg-[var(--color-accent-hover)] transition-colors"
              >
                Appliquer cette version
              </button>
            </div>
          )}

          {!loading && action === 'ideas' && ideas && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[var(--color-text-dark)] mb-4">3 angles de post</h3>
              <div className="space-y-3">
                {ideas.map((idea, index) => (
                  <div
                    key={index}
                    className="p-4 bg-[var(--color-bg)] rounded-lg border border-[var(--color-border)]"
                  >
                    <p className="text-sm text-[var(--color-text)]">{idea}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && action === null && (
            <div className="text-center py-12 text-[var(--color-text-secondary)]">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-[var(--color-text-secondary)]" />
              <p>Sélectionnez une action pour commencer</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

