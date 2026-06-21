'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'

type AgentStatus = 'running' | 'idle' | 'error' | 'done'

interface AgentStatusChipProps {
  status: AgentStatus
  label?: string
  agentType?: 'cos' | 'dd' | 'scout' | 'default'
  className?: string
}

const AGENT_COLORS: Record<string, string> = {
  cos: 'var(--e-agent-cos, #8B5CF6)',
  dd: 'var(--e-agent-dd, #06B6D4)',
  scout: 'var(--e-agent-scout, #F59E0B)',
  default: 'var(--primary)',
}

const STATUS_LABELS: Record<AgentStatus, string> = {
  running: 'Läuft…',
  idle: 'Bereit',
  error: 'Fehler',
  done: 'Fertig',
}

export function AgentStatusChip({
  status,
  label,
  agentType = 'default',
  className,
}: AgentStatusChipProps) {
  const color = AGENT_COLORS[agentType]
  const isRunning = status === 'running'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        className
      )}
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
        color: color,
        border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
      }}
    >
      <span className="relative flex h-2 w-2">
        {isRunning && (
          <span
            className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
            style={{ backgroundColor: color }}
          />
        )}
        <span
          className="relative inline-flex h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      </span>
      {label ?? STATUS_LABELS[status]}
    </span>
  )
}
