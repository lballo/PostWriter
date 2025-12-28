'use client'

import { FileText } from 'lucide-react'
import { Platform } from '@/components/EditorContainer'
import { cn } from '@/lib/utils'

interface TopBarProps {
  platform: Platform
  onPlatformChange: (platform: Platform) => void
  characterCount: number
  maxCharacters: number
  onCopy: () => void
}

export default function TopBar({
  platform,
  onPlatformChange,
  characterCount,
  maxCharacters,
  onCopy,
}: TopBarProps) {
  return (
    <header className="bg-[var(--color-surface)] border-b border-border h-18 px-6" style={{ height: '72px' }}>
      <div className="flex items-center justify-between max-w-6xl mx-auto h-full">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-text" strokeWidth={1.5} />
          <h1 className="text-2xl font-display font-normal text-text-dark">PostWriter</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPlatformChange('linkedin')}
            className={cn(
              'px-4 py-2 text-sm font-medium transition-all rounded-full border',
              platform === 'linkedin'
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                : 'border-border bg-transparent text-text hover:bg-[var(--color-surface)]/50'
            )}
          >
            <span className="flex items-center gap-1.5">
              <span className="text-base">in</span>
              LinkedIn
            </span>
          </button>
          <button
            onClick={() => onPlatformChange('facebook')}
            className={cn(
              'px-4 py-2 text-sm font-medium transition-all rounded-full border',
              platform === 'facebook'
                ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                : 'border-border bg-transparent text-text hover:bg-[var(--color-surface)]/50'
            )}
          >
            <span className="flex items-center gap-1.5">
              <span className="text-base">f</span>
              Facebook
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
