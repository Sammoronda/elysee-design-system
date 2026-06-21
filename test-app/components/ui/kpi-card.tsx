'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'

interface KpiCardProps {
  label: string
  value: string | number
  unit?: string
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  className?: string
  animate?: boolean
  style?: React.CSSProperties
}

export function KpiCard({
  label,
  value,
  unit,
  description,
  trend,
  trendValue,
  className,
  animate = true,
  style,
}: KpiCardProps) {
  return (
    <div
      className={cn('flex flex-col gap-1 rounded-lg border p-6', className)}
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--border)',
        /* Atmospheric KPI gradient */
        background: 'linear-gradient(135deg, var(--card) 0%, color-mix(in srgb, var(--card) 90%, var(--accent) 10%) 100%)',
        ...style,
      }}
    >
      {/* Eyebrow label */}
      <p
        className="text-[10px] font-semibold uppercase tracking-widest"
        style={{ color: 'var(--accent)', letterSpacing: '0.12em' }}
      >
        {label}
      </p>

      {/* Value */}
      <div className="flex items-baseline gap-1">
        <span
          className={cn(
            'text-3xl font-bold tabular-nums',
            animate && 'transition-all duration-500'
          )}
          style={{
            color: 'var(--accent)',
            fontFamily: 'var(--font-mono, monospace)',
          }}
        >
          {value}
        </span>
        {unit && (
          <span className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            {unit}
          </span>
        )}
      </div>

      {/* Trend */}
      {trend && trendValue && (
        <span
          className="flex items-center gap-0.5 text-xs font-medium"
          style={{
            color:
              trend === 'up'
                ? 'var(--e-success, #10B981)'
                : trend === 'down'
                ? 'var(--destructive)'
                : 'var(--muted-foreground)',
          }}
        >
          {trend === 'up' ? '\u25b2' : trend === 'down' ? '\u25bc' : '\u2014'} {trendValue}
        </span>
      )}

      {/* Description */}
      {description && (
        <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
          {description}
        </p>
      )}
    </div>
  )
}
