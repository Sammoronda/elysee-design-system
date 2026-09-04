'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'
import { ConfidentialWatermark } from '../ui/confidential-watermark'

interface DocumentViewerProps {
  src: string
  investorName?: string
  title?: string
  onClose?: () => void
  className?: string
}

export function DocumentViewer({ src, investorName, title, onClose, className }: DocumentViewerProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const prevent = (e: MouseEvent) => e.preventDefault()
    el.addEventListener('contextmenu', prevent)
    return () => el.removeEventListener('contextmenu', prevent)
  }, [])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center',
        className
      )}
      style={{ backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)' }}
      role="dialog"
      aria-label="Dokumenten-Viewer"
    >
      <div
        ref={containerRef}
        className="relative flex flex-col rounded-lg overflow-hidden shadow-2xl"
        style={{
          width: '90vw',
          height: '90vh',
          backgroundColor: 'var(--ip-surface-navy, #0a1628)',
        }}
      >
        {/* Toolbar */}
        <div
          className="flex items-center justify-between px-4 py-3 shrink-0"
          style={{
            borderBottom: '1px solid rgba(201,169,97,0.2)',
            backgroundColor: 'var(--ip-surface-navy, #0a1628)',
          }}
        >
          <span
            className="text-sm font-medium"
            style={{ color: 'var(--ip-text-on-navy, #F5F3EE)', fontFamily: 'var(--font-mono)' }}
          >
            {title ?? 'Dokument'}
          </span>
          <span
            className="text-xs"
            style={{ color: 'rgba(201,169,97,0.6)' }}
          >
            VERTRAULICH
          </span>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-4 text-sm"
              style={{ color: '#9CA3AF' }}
              aria-label="Viewer schließen"
            >
              ✕
            </button>
          )}
        </div>

        {/* PDF iframe + watermark overlay */}
        <div className="relative flex-1 overflow-hidden">
          <iframe
            src={`${src}#toolbar=0&navpanes=0&scrollbar=1`}
            className="h-full w-full border-0 document-viewer-frame"
            title={title ?? 'Dokument'}
            sandbox="allow-same-origin allow-scripts"
          />
          <ConfidentialWatermark
            investorName={investorName}
            date={new Date().toLocaleDateString('de-DE')}
          />
          {/* Print block */}
          <style>{`@media print { .document-viewer-frame { display: none !important; } }`}</style>
        </div>
      </div>
    </div>
  )
}
