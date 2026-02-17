'use client'

import { useState, useRef } from 'react'
import { Upload } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ScanData {
  url: string
  date: string
  trackers: string[]
  cookiesCount: number
  localStorageItems: number
  riskScore: number
}

export function FileUpload({ onUpload }: { onUpload: (data: ScanData[]) => void }) {
  const [dragActive, setDragActive] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File too large. Max 5MB.')
      return
    }

    setLoading(true)
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string
        let data: ScanData[] = []
        
        if (file.name.endsWith('.json')) {
          data = JSON.parse(text)
        } else if (file.name.endsWith('.csv')) {
          const lines = text.split('\n')
          data = lines.slice(1).filter(l => l.trim()).map(line => {
            const values = line.split(',')
            return {
              url: values[0] || '',
              date: values[1] || new Date().toISOString(),
              trackers: (values[2] || '').split(';').filter(Boolean),
              cookiesCount: parseInt(values[3]) || 0,
              localStorageItems: parseInt(values[4]) || 0,
              riskScore: parseInt(values[5]) || 0
            }
          })
        }
        
        onUpload(Array.isArray(data) ? data : [data])
      } catch (err) {
        alert('Invalid file format')
      } finally {
        setLoading(false)
      }
    }
    
    reader.readAsText(file)
  }

  return (
    <div
      onDrop={(e) => {
        e.preventDefault()
        setDragActive(false)
        if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0])
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragActive(true)
      }}
      onDragLeave={() => setDragActive(false)}
      className={cn(
        "border-2 border-dashed rounded-lg p-6 transition-colors cursor-pointer",
        dragActive ? "border-[var(--accent)] bg-[var(--accent)]/10" : "border-[var(--border-default)] hover:border-[var(--border-strong)]"
      )}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".json,.csv"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-2">
        {loading ? (
          <div className="w-5 h-5 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            <Upload className="w-5 h-5 text-[var(--text-secondary)]" />
            <div className="text-sm text-[var(--text-secondary)] text-center">
              <span className="text-[var(--accent)] font-medium">Drop files here</span> or click to browse
              <p className="text-xs text-[var(--text-tertiary)] mt-1">Supports JSON, CSV</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}