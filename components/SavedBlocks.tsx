'use client'

import { useState, useEffect } from 'react'
import { X, Plus, Edit2, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SavedBlocksProps {
  onClose: () => void
  onInsert: (text: string) => void
}

interface Block {
  id: string
  name: string
  content: string
}

const DEFAULT_BLOCKS: Block[] = [
  {
    id: 'cta',
    name: 'CTA',
    content: '👉 Découvrez-en plus dans les commentaires !',
  },
  {
    id: 'signature',
    name: 'Signature 2 lignes',
    content: 'John Doe\nCEO chez Ma Startup',
  },
  {
    id: 'hashtags',
    name: 'Hashtags',
    content: '#LinkedIn #Business #Entrepreneur',
  },
  {
    id: 'disclaimer',
    name: 'Disclaimer',
    content: '⚠️ Les opinions exprimées sont personnelles.',
  },
]

const STORAGE_KEY = 'postwriter_saved_blocks'
const MAX_CUSTOM_BLOCKS = 10

export default function SavedBlocks({ onClose, onInsert }: SavedBlocksProps) {
  const [blocks, setBlocks] = useState<Block[]>(DEFAULT_BLOCKS)
  const [editingBlock, setEditingBlock] = useState<Block | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newBlockName, setNewBlockName] = useState('')
  const [newBlockContent, setNewBlockContent] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const customBlocks = JSON.parse(saved) as Block[]
        setBlocks([...DEFAULT_BLOCKS, ...customBlocks])
      } catch (e) {
        console.error('Error loading saved blocks:', e)
      }
    }
  }, [])

  const saveBlocks = (updatedBlocks: Block[]) => {
    const customBlocks = updatedBlocks.filter(
      (b) => !DEFAULT_BLOCKS.find((db) => db.id === b.id)
    )
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customBlocks))
    setBlocks(updatedBlocks)
  }

  const handleAddBlock = () => {
    if (!newBlockName.trim() || !newBlockContent.trim()) return

    const customBlocks = blocks.filter(
      (b) => !DEFAULT_BLOCKS.find((db) => db.id === b.id)
    )

    if (customBlocks.length >= MAX_CUSTOM_BLOCKS) {
      alert(`Vous ne pouvez créer que ${MAX_CUSTOM_BLOCKS} blocs personnalisés maximum.`)
      return
    }

    const newBlock: Block = {
      id: `custom-${Date.now()}`,
      name: newBlockName.trim(),
      content: newBlockContent.trim(),
    }

    saveBlocks([...blocks, newBlock])
    setNewBlockName('')
    setNewBlockContent('')
    setShowAddForm(false)
  }

  const handleEditBlock = (block: Block) => {
    setEditingBlock(block)
  }

  const handleSaveEdit = () => {
    if (!editingBlock) return

    const updatedBlocks = blocks.map((b) =>
      b.id === editingBlock.id ? editingBlock : b
    )
    saveBlocks(updatedBlocks)
    setEditingBlock(null)
  }

  const handleDeleteBlock = (blockId: string) => {
    if (DEFAULT_BLOCKS.find((db) => db.id === blockId)) {
      alert('Les blocs par défaut ne peuvent pas être supprimés.')
      return
    }

    if (confirm('Êtes-vous sûr de vouloir supprimer ce bloc ?')) {
      const updatedBlocks = blocks.filter((b) => b.id !== blockId)
      saveBlocks(updatedBlocks)
    }
  }

  return (
    <div className="bg-[var(--color-surface)] rounded-xl shadow-soft border border-border p-4 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-medium text-text">Blocs mémorisés</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-black/5 rounded transition-colors"
        >
          <X className="w-4 h-4 text-text-secondary" strokeWidth={1.5} />
        </button>
      </div>

      {/* Add Block Form */}
      {showAddForm && (
        <div className="mb-4 p-3 bg-bg rounded-lg border border-border">
          <input
            type="text"
            value={newBlockName}
            onChange={(e) => setNewBlockName(e.target.value)}
            placeholder="Nom du bloc"
            className="w-full mb-2 px-3 py-2 border border-border rounded-md bg-[var(--color-surface)] text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/35"
          />
          <textarea
            value={newBlockContent}
            onChange={(e) => setNewBlockContent(e.target.value)}
            placeholder="Contenu du bloc"
            rows={3}
            className="w-full px-3 py-2 border border-border rounded-md bg-[var(--color-surface)] text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/35 resize-none"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleAddBlock}
              className="flex-1 px-3 py-1.5 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-md text-sm hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              Ajouter
            </button>
            <button
              onClick={() => {
                setShowAddForm(false)
                setNewBlockName('')
                setNewBlockContent('')
              }}
              className="px-3 py-1.5 bg-[var(--color-surface)] text-text rounded-md text-sm hover:bg-black/5 transition-colors border border-border"
            >
              Annuler
            </button>
          </div>
        </div>
      )}

      {/* Add Button */}
      {!showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="mb-4 w-full px-4 py-2 bg-[var(--color-accent)] text-[var(--color-surface)] rounded-lg text-sm font-medium hover:bg-[var(--color-accent-hover)] transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Créer un bloc
        </button>
      )}

      {/* Blocks List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {blocks.map((block) => (
          <div
            key={block.id}
            className="p-3 border border-border rounded-lg hover:border-accent/30 transition-colors"
          >
            {editingBlock?.id === block.id ? (
              <div>
                <input
                  type="text"
                  value={editingBlock.name}
                  onChange={(e) =>
                    setEditingBlock({ ...editingBlock, name: e.target.value })
                  }
                  className="w-full mb-2 px-2 py-1 border border-border rounded text-sm bg-[var(--color-surface)] text-text focus:outline-none focus:ring-2 focus:ring-accent/35"
                />
                <textarea
                  value={editingBlock.content}
                  onChange={(e) =>
                    setEditingBlock({ ...editingBlock, content: e.target.value })
                  }
                  rows={3}
                  className="w-full px-2 py-1 border border-border rounded text-sm bg-[var(--color-surface)] text-text focus:outline-none focus:ring-2 focus:ring-accent/35 resize-none"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1 bg-[var(--color-accent)] text-[var(--color-surface)] rounded text-xs hover:bg-[var(--color-accent-hover)] transition-colors"
                  >
                    Enregistrer
                  </button>
                  <button
                    onClick={() => setEditingBlock(null)}
                    className="px-3 py-1 bg-[var(--color-surface)] text-text rounded text-xs hover:bg-black/5 transition-colors border border-border"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm text-text">{block.name}</h4>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEditBlock(block)}
                      className="p-1 hover:bg-black/5 rounded transition-colors"
                      title="Modifier"
                    >
                      <Edit2 className="w-3 h-3 text-text-secondary" strokeWidth={1.5} />
                    </button>
                    {!DEFAULT_BLOCKS.find((db) => db.id === block.id) && (
                      <button
                        onClick={() => handleDeleteBlock(block.id)}
                        className="p-1 hover:bg-black/5 rounded transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3 h-3 text-[var(--color-accent)]" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-xs text-text-secondary mb-2 whitespace-pre-wrap">
                  {block.content}
                </p>
                <button
                  onClick={() => onInsert(block.content)}
                  className="w-full px-3 py-1.5 bg-[var(--color-surface)] text-text rounded text-xs hover:bg-black/5 transition-colors border border-border"
                >
                  Insérer
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
