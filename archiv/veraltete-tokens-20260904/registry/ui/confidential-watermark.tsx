import * as React from 'react'
import { cn } from '@/lib/utils'

interface ConfidentialWatermarkProps {
  investorName?: string
  date?: string
  text?: string
  opacity?: number
  className?: string
}

export function ConfidentialWatermark({
  investorName,
  date,
  text,
  opacity = 0.08,
  className,
}: ConfidentialWatermarkProps) {
  const watermarkText = text ?? [
    'VERTRAULICH',
    investorName,
    date ?? new Date().toLocaleDateString('de-DE'),
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <div
      className={cn('pointer-events-none absolute inset-0 overflow-hidden select-none', className)}
      aria-hidden="true"
      style={{ opacity }}
    >
      {/* Diagonal repeating watermark */}
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="absolute whitespace-nowrap text-sm font-bold uppercase tracking-widest"
          style={{
            top: `${(i * 100) / 12}%`,
            left: '-10%',
            transform: 'rotate(-30deg)',
            color: 'var(--foreground)',
            width: '120%',
          }}
        >
          {watermarkText}&emsp;{watermarkText}&emsp;{watermarkText}
        </div>
      ))}
    </div>
  )
}
