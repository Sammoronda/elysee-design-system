'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'
import { SourceBadge } from '../ui/source-badge'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  author?: string
  timestamp?: string
  sources?: Array<{ source: string; page?: number; href?: string }>
}

interface QaThreadProps {
  messages: Message[]
  onSend: (question: string) => void
  isStreaming?: boolean
  streamingContent?: string
  suggestions?: string[]
  disclaimer?: string
  mode?: 'investor' | 'dd'
  userName?: string
  className?: string
}

export function QaThread({
  messages,
  onSend,
  isStreaming = false,
  streamingContent = '',
  suggestions = [],
  disclaimer,
  mode = 'investor',
  userName = 'Sie',
  className,
}: QaThreadProps) {
  const [input, setInput] = React.useState('')
  const endRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  const handleSend = () => {
    const q = input.trim()
    if (!q) return
    setInput('')
    onSend(q)
  }

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => onSend(s)}
              className="rounded-full border px-3 py-1 text-xs transition-colors duration-150"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--muted-foreground)',
                backgroundColor: 'var(--muted)',
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Message list */}
      <div
        className="flex flex-col gap-4 overflow-y-auto"
        style={{ maxHeight: '480px' }}
        aria-live="polite"
      >
        {messages.map((msg) => (
          <div key={msg.id} className={cn('flex flex-col gap-1', msg.role === 'user' ? 'items-end' : 'items-start')}>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
              <span className="font-semibold uppercase tracking-wide">
                {msg.role === 'user'
                  ? userName
                  : mode === 'investor'
                  ? '⬡ ÉLYSÉE CAPITAL'
                  : '🤖 DD-ENGINE'}
              </span>
              {msg.timestamp && <span>{msg.timestamp}</span>}
            </div>
            <div
              className="max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed"
              style={
                msg.role === 'assistant' && mode === 'investor'
                  ? {
                      backgroundColor: 'var(--ip-surface-navy, #0a1628)',
                      color: 'var(--ip-text-on-navy, #F5F3EE)',
                      border: '1px solid rgba(201,169,97,0.2)',
                    }
                  : {
                      backgroundColor: 'var(--muted)',
                      color: 'var(--foreground)',
                      border: '1px solid var(--border)',
                    }
              }
            >
              {msg.content}
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {msg.sources.map((src, i) => (
                    <SourceBadge key={i} source={src.source} page={src.page} href={src.href} />
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Streaming indicator */}
        {isStreaming && (
          <div className="flex flex-col gap-1 items-start">
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--muted-foreground)' }}>
              <span className="font-semibold uppercase tracking-wide">
                {mode === 'investor' ? '⬡ ÉLYSÉE CAPITAL' : '🤖 DD-ENGINE'}
              </span>
            </div>
            <div
              className="max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed"
              style={{
                backgroundColor: mode === 'investor' ? 'var(--ip-surface-navy, #0a1628)' : 'var(--muted)',
                color: mode === 'investor' ? 'var(--ip-text-on-navy, #F5F3EE)' : 'var(--foreground)',
                border: '1px solid var(--border)',
              }}
            >
              {streamingContent}
              <span
                className="inline-block w-0.5 h-4 ml-0.5 animate-pulse"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Disclaimer */}
      {disclaimer && (
        <p className="text-[11px]" style={{ color: 'var(--muted-foreground)' }}>
          {disclaimer}
        </p>
      )}

      {/* Input */}
      <div
        className="flex items-end gap-2 rounded-lg border p-2"
        style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
          placeholder="Ihre Frage…"
          rows={1}
          className="flex-1 resize-none bg-transparent text-sm outline-none"
          style={{ color: 'var(--foreground)', maxHeight: '96px' }}
          disabled={isStreaming}
        />
        <button
          onClick={handleSend}
          disabled={isStreaming || !input.trim()}
          className="rounded px-3 py-2 text-sm font-medium transition-colors duration-150 disabled:opacity-40"
          style={{
            backgroundColor: mode === 'investor' ? 'var(--primary, #0a1628)' : 'var(--primary)',
            color: '#FFFFFF',
          }}
          aria-label="Frage senden"
        >
          &rarr;
        </button>
      </div>
    </div>
  )
}
