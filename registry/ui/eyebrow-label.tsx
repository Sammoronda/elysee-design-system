import * as React from 'react'
import { cn } from '@/lib/utils'

interface EyebrowLabelProps {
  children: React.ReactNode
  className?: string
  accent?: boolean
}

export function EyebrowLabel({ children, className, accent = false }: EyebrowLabelProps) {
  return (
    <p
      className={cn('text-[10px] font-semibold uppercase tracking-widest', className)}
      style={{
        letterSpacing: '0.12em',
        color: accent ? 'var(--accent)' : 'var(--muted-foreground)',
      }}
    >
      {children}
    </p>
  )
}
