'use client'

import { useState, useEffect } from 'react'
import { X, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChecklistProps {
  onClose: () => void
}

interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: 'hook', label: 'Hook accrocheur en début de post', checked: false },
  { id: 'value', label: 'Valeur ajoutée claire', checked: false },
  { id: 'example', label: 'Exemple concret ou cas d\'usage', checked: false },
  { id: 'cta', label: 'Call-to-action présent', checked: false },
  { id: 'breathing', label: 'Respiration (sauts de ligne, paragraphes)', checked: false },
  { id: 'emojis', label: 'Emojis utilisés avec modération', checked: false },
]

const STORAGE_KEY = 'postwriter_checklist'

export default function Checklist({ onClose }: ChecklistProps) {
  const [items, setItems] = useState<ChecklistItem[]>(DEFAULT_CHECKLIST)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const savedItems = JSON.parse(saved) as ChecklistItem[]
        const merged = DEFAULT_CHECKLIST.map((defaultItem) => {
          const savedItem = savedItems.find((si) => si.id === defaultItem.id)
          return savedItem || defaultItem
        })
        setItems(merged)
      } catch (e) {
        console.error('Error loading checklist:', e)
      }
    }
  }, [])

  const handleToggle = (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    )
    setItems(updated)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  }

  const handleReset = () => {
    if (confirm('Réinitialiser toute la checklist ?')) {
      const reset = items.map((item) => ({ ...item, checked: false }))
      setItems(reset)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reset))
    }
  }

  const checkedCount = items.filter((item) => item.checked).length
  const totalCount = items.length

  return (
    <div className="bg-[var(--color-surface)] rounded-xl shadow-soft border border-border p-4 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-medium text-text">Avant de publier</h3>
          <p className="text-xs text-text-secondary mt-1">
            {checkedCount}/{totalCount} éléments cochés
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-black/5 rounded transition-colors"
        >
          <X className="w-4 h-4 text-text-secondary" strokeWidth={1.5} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-all"
            style={{ width: `${(checkedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {items.map((item) => (
          <label
            key={item.id}
            className="flex items-start gap-3 p-3 border border-border rounded-lg hover:border-accent/30 transition-colors cursor-pointer"
          >
            <div className="relative flex-shrink-0 mt-0.5">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleToggle(item.id)}
                className="sr-only"
              />
              <div
                className={cn(
                  'w-5 h-5 border-2 rounded flex items-center justify-center transition-colors',
                  item.checked
                    ? 'bg-[var(--color-accent)] border-[var(--color-accent)]'
                    : 'border-border bg-[var(--color-surface)]'
                )}
              >
                {item.checked && <Check className="w-3 h-3 text-[var(--color-surface)]" strokeWidth={2.5} />}
              </div>
            </div>
            <span
              className={cn(
                'flex-1 text-sm',
                item.checked ? 'text-text-secondary line-through' : 'text-text'
              )}
            >
              {item.label}
            </span>
          </label>
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="mt-4 w-full px-4 py-2 bg-[var(--color-surface)] text-text rounded-md text-sm font-medium hover:bg-black/5 transition-colors border border-border"
      >
        Réinitialiser
      </button>
    </div>
  )
}
