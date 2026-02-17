'use client'

import { ShieldCheck, Plus } from 'lucide-react'

export function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-[var(--border-default)] rounded-lg bg-[var(--bg-base)]">
      <ShieldCheck className="w-10 h-10 text-[var(--text-tertiary)] mb-3" />
      <h3 className="text-sm font-medium text-[var(--text-primary)] mb-1">No scans yet</h3>
      <p className="text-xs text-[var(--text-secondary)] mb-4 text-center max-w-xs">
        Start by scanning your first website to detect trackers and generate privacy policies.
      </p>
      <button
        onClick={onAdd}
        className="flex items-center gap-2 px-3 py-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-medium rounded-md transition-colors"
      >
        <Plus className="w-3.5 h-3.5" />
        Add your first scan
      </button>
    </div>
  )
}