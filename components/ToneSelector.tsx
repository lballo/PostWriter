'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tone = 'sobre' | 'inspirant' | 'storytelling' | 'punchy' | 'premium'

interface ToneSelectorProps {
  onToneChange: (tone: Tone) => void
}

const TONES: { value: Tone; label: string; description: string }[] = [
  {
    value: 'sobre',
    label: 'Sobre',
    description: 'Ton professionnel et factuel',
  },
  {
    value: 'inspirant',
    label: 'Inspirant',
    description: 'Ton motivant et positif',
  },
  {
    value: 'storytelling',
    label: 'Storytelling',
    description: 'Narratif et personnel',
  },
  {
    value: 'punchy',
    label: 'Punchy',
    description: 'Direct et percutant',
  },
  {
    value: 'premium',
    label: 'Premium',
    description: 'Élégant et raffiné',
  },
]

export default function ToneSelector({ onToneChange }: ToneSelectorProps) {
  const [selectedTone, setSelectedTone] = useState<Tone>('sobre')
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (tone: Tone) => {
    setSelectedTone(tone)
    onToneChange(tone)
    setIsOpen(false)
  }

  const selectedToneData = TONES.find((t) => t.value === selectedTone)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 bg-[var(--color-surface)] text-text rounded-md text-sm font-medium hover:bg-black/5 transition-colors flex items-center gap-2 border border-border"
      >
        <span>Ton: {selectedToneData?.label}</span>
        <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', isOpen && 'rotate-180')} strokeWidth={1.5} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full left-0 mt-2 w-64 bg-[var(--color-surface)] rounded-lg shadow-soft border border-border z-20">
            {TONES.map((tone) => (
              <button
                key={tone.value}
                onClick={() => handleSelect(tone.value)}
                className={cn(
                  'w-full text-left px-4 py-3 hover:bg-black/5 transition-colors',
                  selectedTone === tone.value && 'bg-[var(--color-accent)]/12',
                  tone.value === TONES[0].value && 'rounded-t-lg',
                  tone.value === TONES[TONES.length - 1].value && 'rounded-b-lg'
                )}
              >
                <div className="font-medium text-text">{tone.label}</div>
                <div className="text-xs text-text-secondary mt-0.5">{tone.description}</div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
