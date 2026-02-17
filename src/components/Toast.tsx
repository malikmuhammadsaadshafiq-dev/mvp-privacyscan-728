'use client'

import { useEffect } from 'react'
import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Toast {
  id: string
  message: string
  type: 'success' | 'error'
}

export function Toast({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2 fade-in duration-150">
      <div className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border",
        toast.type === 'success' ? "bg-[var(--bg-raised)] border-[var(--color-success)]/30" : "bg-[var(--bg-raised)] border-[var(--color-error)]/30"
      )}>
        {toast.type === 'success' ? (
          <CheckCircle className="w-4 h-4 text-[var(--color-success)]" />
        ) : (
          <AlertCircle className="w-4 h-4 text-[var(--color-error)]" />
        )}
        <span className="text-sm text-[var(--text-primary)]">{toast.message}</span>
        <button onClick={onClose} className="ml-2 hover:opacity-70">
          <X className="w-4 h-4 text-[var(--text-secondary)]" />
        </button>
      </div>
    </div>
  )
}