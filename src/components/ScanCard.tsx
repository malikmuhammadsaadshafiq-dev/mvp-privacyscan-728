'use client'

import { useState } from 'react'
import { Shield, Trash2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Scan {
  id: string
  url: string
  date: string
  status: 'completed' | 'scanning' | 'failed'
  trackers: string[]
  cookiesCount: number
  localStorageItems: number
  riskScore: number
}

export function ScanCard({ scan, onDelete }: { scan: Scan; onDelete: (id: string) => void }) {
  const [isExiting, setIsExiting] = useState(false)

  const handleDelete = () => {
    setIsExiting(true)
    setTimeout(() => onDelete(scan.id), 150)
  }

  const riskColor = scan.riskScore > 70 ? 'text-red-400' : scan.riskScore > 40 ? 'text-amber-400' : 'text-emerald-400'
  const riskBg = scan.riskScore > 70 ? 'bg-red-400/10' : scan.riskScore > 40 ? 'bg-amber-400/10' : 'bg-emerald-400/10'

  return (
    <div className={cn(
      "bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 transition-all duration-150",
      isExiting ? "opacity-0 scale-95" : "opacity-100"
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Shield className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span className="text-sm font-medium text-[var(--text-primary)] truncate">
            {new URL(scan.url).hostname}
          </span>
        </div>
        <button
          onClick={handleDelete}
          className="p-1 hover:bg-[var(--bg-hover)] rounded transition-colors shrink-0"
          aria-label="Delete scan"
        >
          <Trash2 className="w-4 h-4 text-[var(--text-secondary)] hover:text-[var(--color-error)]" />
        </button>
      </div>
      
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Trackers</span>
          <span className="text-[var(--text-primary)] font-medium">{scan.trackers.length}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-[var(--text-secondary)]">Cookies</span>
          <span className="text-[var(--text-primary)] font-medium">{scan.cookiesCount}</span>
        </div>
      </div>

      <div className={cn("flex items-center justify-between p-2 rounded", riskBg)}>
        <span className="text-xs text-[var(--text-secondary)]">Risk Score</span>
        <span className={cn("text-sm font-bold", riskColor)}>{scan.riskScore}</span>
      </div>

      <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
        <AlertCircle className="w-3 h-3" />
        <span>{scan.trackers.slice(0, 2).join(', ')}{scan.trackers.length > 2 ? '...' : ''}</span>
      </div>
    </div>
  )
}