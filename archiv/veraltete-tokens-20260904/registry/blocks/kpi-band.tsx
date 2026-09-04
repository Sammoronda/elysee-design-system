import * as React from 'react'
import { cn } from '@/lib/utils'
import { KpiCard } from '../ui/kpi-card'

export interface KpiMetric {
  label: string
  value: string | number
  unit?: string
  description?: string
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
}

interface KpiBandProps {
  metrics: KpiMetric[]
  className?: string
}

export function KpiBand({ metrics, className }: KpiBandProps) {
  return (
    <div
      className={cn(
        'grid gap-4',
        metrics.length === 4
          ? 'grid-cols-2 md:grid-cols-4'
          : metrics.length === 5
          ? 'grid-cols-2 md:grid-cols-5'
          : 'grid-cols-2 md:grid-cols-3',
        className
      )}
    >
      {metrics.map((metric, i) => (
        <KpiCard
          key={i}
          label={metric.label}
          value={metric.value}
          unit={metric.unit}
          description={metric.description}
          trend={metric.trend}
          trendValue={metric.trendValue}
          /* Micro-animation: stagger on load */
          style={{ animationDelay: `${i * 60}ms` } as React.CSSProperties}
        />
      ))}
    </div>
  )
}
