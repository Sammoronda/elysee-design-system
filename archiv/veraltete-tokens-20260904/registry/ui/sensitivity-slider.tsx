'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'

interface SensitivitySliderProps {
  label: string
  min: number
  max: number
  value: number
  step?: number
  format?: (v: number) => string
  onChange: (value: number) => void
  delta?: number
  className?: string
}

export function SensitivitySlider({
  label,
  min,
  max,
  value,
  step = 0.1,
  format = (v) => String(v),
  onChange,
  delta,
  className,
}: SensitivitySliderProps) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className={cn('grid grid-cols-[1fr_auto] items-center gap-3', className)}>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
          {label}
        </label>
        {/* Track */}
        <div className="relative h-1 rounded-full" style={{ backgroundColor: 'var(--border)' }}>
          {/* Active track — Gold */}
          <div
            className="absolute left-0 top-0 h-full rounded-full transition-all duration-150"
            style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label={label}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value}
          />
          {/* Gold thumb */}
          <div
            className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-white shadow-md transition-all duration-150"
            style={{
              left: `calc(${pct}% - 8px)`,
              backgroundColor: 'var(--accent)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
            }}
          />
        </div>
      </div>

      {/* Value + delta */}
      <div className="flex flex-col items-end text-right min-w-[56px]">
        <span
          className="text-[15px] font-medium tabular-nums"
          style={{ fontFamily: 'var(--font-mono, monospace)', color: 'var(--foreground)' }}
        >
          {format(value)}
        </span>
        {delta !== undefined && Math.abs(delta) >= 0.05 && (
          <span
            className="text-xs font-medium"
            style={{
              color:
                delta > 0
                  ? '#059669'
                  : delta < 0
                  ? '#DC2626'
                  : 'var(--muted-foreground)',
            }}
          >
            {delta > 0 ? '▲' : '▼'} {format(Math.abs(delta))}
          </span>
        )}
      </div>
    </div>
  )
}
