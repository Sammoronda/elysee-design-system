import * as React from 'react'
import { cn } from '@/lib/utils'

interface SourceBadgeProps {
  source: string
  page?: string | number
  date?: string
  href?: string
  className?: string
}

export function SourceBadge({ source, page, date, href, className }: SourceBadgeProps) {
  const content = (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium',
        'border transition-colors duration-150',
        href && 'cursor-pointer hover:opacity-80',
        className
      )}
      style={{
        borderColor: 'var(--border)',
        backgroundColor: 'var(--muted)',
        color: 'var(--muted-foreground)',
        fontFamily: 'var(--font-mono, monospace)',
      }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <path d="M1 5h8M5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{source}</span>
      {page && <span style={{ color: 'var(--accent)' }}>S. {page}</span>}
      {date && <span className="opacity-60">{date}</span>}
    </span>
  )

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>
  }
  return content
}
