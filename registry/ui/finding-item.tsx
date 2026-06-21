'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'

export type FindingSeverity = 'critical' | 'major' | 'minor' | 'positive'

interface FindingItemProps {
  id: string | number
  severity: FindingSeverity
  title: string
  description: string
  sourceRef?: string
  author?: string
  date?: string
  expanded?: boolean
  onExpand?: () => void
  onShowDocument?: () => void
  onComment?: () => void
  className?: string
}

const SEVERITY_STYLES: Record<FindingSeverity, { border: string; bg: string; label: string; color: string }> = {
  critical: { border: '#EF4444', bg: 'rgba(239,68,68,0.05)', label: 'KRITISCH', color: '#EF4444' },
  major:    { border: '#F59E0B', bg: 'rgba(245,158,11,0.05)', label: 'MAJOR',    color: '#F59E0B' },
  minor:    { border: '#6B7280', bg: 'transparent',           label: 'MINOR',    color: '#6B7280' },
  positive: { border: '#10B981', bg: 'rgba(16,185,129,0.05)', label: 'POSITIV',  color: '#10B981' },
}

export function FindingItem({
  id,
  severity,
  title,
  description,
  sourceRef,
  author,
  date,
  onShowDocument,
  onComment,
  className,
}: FindingItemProps) {
  const s = SEVERITY_STYLES[severity]

  return (
    <div
      className={cn('rounded-r-md p-4 transition-colors duration-150', className)}
      style={{
        borderLeft: `3px solid ${s.border}`,
        background: s.bg,
        backgroundColor: s.bg || 'var(--card)',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: s.color }}>
            #{id}
          </span>
          <span
            className="inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
            style={{ color: s.color, backgroundColor: `color-mix(in srgb, ${s.border} 12%, transparent)` }}
          >
            {s.label}
          </span>
        </div>
        {(author || date) && (
          <span className="text-xs shrink-0" style={{ color: 'var(--muted-foreground)' }}>
            {author}{author && date ? ' · ' : ''}{date}
          </span>
        )}
      </div>

      {/* Title */}
      <p className="text-base font-semibold mb-1" style={{ color: 'var(--foreground)' }}>
        {title}
      </p>

      {/* Description */}
      <p className="text-sm leading-relaxed mb-2" style={{ color: 'var(--muted-foreground)' }}>
        {description}
      </p>

      {/* Source */}
      {sourceRef && (
        <p className="text-xs italic mb-3" style={{ color: 'var(--primary, #06B6D4)' }}>
          {sourceRef}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3">
        {onShowDocument && (
          <button
            onClick={onShowDocument}
            className="text-xs underline underline-offset-2"
            style={{ color: 'var(--primary)' }}
          >
            Dokument anzeigen
          </button>
        )}
        {onComment && (
          <button
            onClick={onComment}
            className="text-xs underline underline-offset-2"
            style={{ color: 'var(--muted-foreground)' }}
          >
            Kommentar
          </button>
        )}
      </div>
    </div>
  )
}
