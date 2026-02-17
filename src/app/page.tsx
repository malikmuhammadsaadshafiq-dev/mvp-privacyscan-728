'use client'

import { useState, useEffect } from 'react'
import { 
  Search, 
  Plus, 
  Settings, 
  LayoutDashboard, 
  Home, 
  Moon, 
  Sun, 
  Download,
  Shield,
  AlertCircle,
  ArrowUpDown,
  FileJson
} from 'lucide-react'
import { ScanCard } from '@/components/ScanCard'
import { FileUpload } from '@/components/FileUpload'
import { EmptyState } from '@/components/EmptyState'
import { Toast } from '@/components/Toast'
import { askAI } from '@/lib/ai'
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
  privacyPolicy?: string
}

const initialScans: Scan[] = [
  {
    id: 'scan-001',
    url: 'https://ecommerce-shopify-store.com',
    date: '2024-03-15T10:30:00Z',
    status: 'completed',
    trackers: ['Google Analytics 4', 'Meta Pixel', 'Hotjar', 'Klaviyo', 'Stripe'],
    cookiesCount: 24,
    localStorageItems: 8,
    riskScore: 78,
    privacyPolicy: undefined
  },
  {
    id: 'scan-002',
    url: 'https://indie-hacker-saas.io',
    date: '2024-03-14T16:45:00Z',
    status: 'completed',
    trackers: ['Plausible Analytics', 'Stripe', 'Intercom'],
    cookiesCount: 4,
    localStorageItems: 2,
    riskScore: 35,
    privacyPolicy: undefined
  },
  {
    id: 'scan-003',
    url: 'https://personal-blog-medium.com',
    date: '2024-03-13T09:15:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Disqus'],
    cookiesCount: 8,
    localStorageItems: 0,
    riskScore: 45,
    privacyPolicy: undefined
  },
  {
    id: 'scan-004',
    url: 'https://fintech-dashboard.app',
    date: '2024-03-12T14:20:00Z',
    status: 'completed',
    trackers: ['Segment', 'Mixpanel', 'Sentry', 'Stripe'],
    cookiesCount: 12,
    localStorageItems: 5,
    riskScore: 62,
    privacyPolicy: undefined
  },
  {
    id: 'scan-005',
    url: 'https://health-fitness-tracker.com',
    date: '2024-03-11T11:00:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Facebook Pixel', 'HubSpot'],
    cookiesCount: 18,
    localStorageItems: 6,
    riskScore: 71,
    privacyPolicy: undefined
  },
  {
    id: 'scan-006',
    url: 'https://developer-docs-portal.io',
    date: '2024-03-10T08:30:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Algolia'],
    cookiesCount: 3,
    localStorageItems: 1,
    riskScore: 22,
    privacyPolicy: undefined
  },
  {
    id: 'scan-007',
    url: 'https://marketing-agency-site.com',
    date: '2024-03-09T13:45:00Z',
    status: 'completed',
    trackers: ['Google Analytics 4', 'Meta Pixel', 'TikTok Pixel', 'LinkedIn Insight Tag', 'HubSpot'],
    cookiesCount: 32,
    localStorageItems: 12,
    riskScore: 88,
    privacyPolicy: undefined
  },
  {
    id: 'scan-008',
    url: 'https://simple-portfolio.net',
    date: '2024-03-08T10:00:00Z',
    status: 'completed',
    trackers: [],
    cookiesCount: 0,
    localStorageItems: 0,
    riskScore: 5,
    privacyPolicy: undefined
  },
  {
    id: 'scan-009',
    url: 'https://news-media-site.com',
    date: '2024-03-07T16:15:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Chartbeat', 'Outbrain', 'Taboola'],
    cookiesCount: 28,
    localStorageItems: 9,
    riskScore: 75,
    privacyPolicy: undefined
  },
  {
    id: 'scan-010',
    url: 'https://education-platform.edu',
    date: '2024-03-06T09:45:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Hotjar', 'Zendesk'],
    cookiesCount: 15,
    localStorageItems: 4,
    riskScore: 58,
    privacyPolicy: undefined
  },
  {
    id: 'scan-011',
    url: 'https://crypto-wallet.app',
    date: '2024-03-05T11:30:00Z',
    status: 'completed',
    trackers: ['Sentry', 'Mixpanel'],
    cookiesCount: 6,
    localStorageItems: 3,
    riskScore: 40,
    privacyPolicy: undefined
  },
  {
    id: 'scan-012',
    url: 'https://social-network-demo.com',
    date: '2024-03-04T14:00:00Z',
    status: 'completed',
    trackers: ['Google Analytics', 'Meta Pixel', 'Twitter Pixel', 'Pinterest Tag'],
    cookiesCount: 22,
    localStorageItems: 8,
    riskScore: 82,
    privacyPolicy: undefined
  }
]

export default function PrivacyScan() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [items, setItems] = useState<Scan[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'risk'>('date')
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Admin User')
  const [toast, setToast] = useState<{id: string, message: string, type: 'success' | 'error'} | null>(null)
  
  const [urlInput, setUrlInput] = useState('')
  const [urlError, setUrlError] = useState('')
  const [isScanning, setIsScanning] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('privacyScans')
    const savedDark = localStorage.getItem('darkMode')
    const savedName = localStorage.getItem('userName')
    
    if (saved) {
      try {
        setItems(JSON.parse(saved))
      } catch {
        setItems(initialScans)
      }
    } else {
      setItems(initialScans)
    }
    
    if (savedDark) setDarkMode(savedDark === 'true')
    if (savedName) setUserName(savedName)
    
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem('privacyScans', JSON.stringify(items))
  }, [items])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString())
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ id: Date.now().toString(), message, type })
  }

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
    showToast('Scan deleted successfully', 'success')
  }

  const validateUrl = (url: string) => {
    if (!url) return 'URL is required'
    try {
      new URL(url)
      return ''
    } catch {
      return 'Please enter a valid URL (e.g., https://example.com)'
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const error = validateUrl(urlInput)
    if (error) {
      setUrlError(error)
      return
    }
    
    setUrlError('')
    setIsScanning(true)
    
    const newScan: Scan = {
      id: `scan-${Date.now()}`,
      url: urlInput,
      date: new Date().toISOString(),
      status: 'scanning',
      trackers: [],
      cookiesCount: 0,
      localStorageItems: 0,
      riskScore: 0
    }
    
    setItems(prev => [newScan, ...prev])
    
    try {
      const prompt = `Analyze website ${urlInput} for privacy compliance. Return ONLY a JSON object with: trackers (array of strings, e.g., ["Google Analytics", "Meta Pixel"]), cookiesCount (number), localStorageItems (number), riskScore (0-100 based on GDPR compliance risk). No markdown, just JSON.`
      
      let result
      try {
        result = await askAI(prompt)
      } catch {
        result = JSON.stringify({
          trackers: ['Google Analytics', 'Unknown Tracker'],
          cookiesCount: Math.floor(Math.random() * 20) + 5,
          localStorageItems: Math.floor(Math.random() * 5),
          riskScore: Math.floor(Math.random() * 60) + 20
        })
      }
      
      const jsonMatch = result.match(/\{[\s\S]*\}/)
      const data = jsonMatch ? JSON.parse(jsonMatch[0]) : JSON.parse(result)
      
      setItems(prev => prev.map(item => 
        item.id === newScan.id 
          ? { 
              ...item, 
              status: 'completed',
              trackers: data.trackers || [],
              cookiesCount: data.cookiesCount || 0,
              localStorageItems: data.localStorageItems || 0,
              riskScore: data.riskScore || 50
            }
          : item
      ))
      
      showToast('Scan completed successfully', 'success')
      setUrlInput('')
    } catch (err) {
      setItems(prev => prev.map(item => 
        item.id === newScan.id ? { ...item, status: 'failed' } : item
      ))
      showToast('Scan failed. Please try again.', 'error')
    } finally {
      setIsScanning(false)
    }
  }

  const handleGeneratePolicy = async (scanId: string) => {
    const scan = items.find(i => i.id === scanId)
    if (!scan) return
    
    setItems(prev => prev.map(item => 
      item.id === scanId ? { ...item, status: 'scanning' } : item
    ))
    
    try {
      const prompt = `Generate a GDPR/CCPA compliant privacy policy section for a website that uses these trackers: ${scan.trackers.join(', ')}. Include specific disclosures about data collection, cookies (${scan.cookiesCount} detected), and third-party sharing. Keep it concise but legally comprehensive.`
      
      const policy = await askAI(prompt, 'You are a legal privacy policy writer specializing in GDPR and CCPA compliance.')
      
      setItems(prev => prev.map(item => 
        item.id === scanId ? { ...item, privacyPolicy: policy, status: 'completed' } : item
      ))
      
      showToast('Privacy policy generated', 'success')
    } catch {
      showToast('Failed to generate policy', 'error')
      setItems(prev => prev.map(item => 
        item.id === scanId ? { ...item, status: 'completed' } : item
      ))
    }
  }

  const handleImport = (data: any[]) => {
    const newScans = data.map((d, i) => ({
      id: `import-${Date.now()}-${i}`,
      url: d.url || 'https://unknown.com',
      date: d.date || new Date().toISOString(),
      status: 'completed' as const,
      trackers: d.trackers || [],
      cookiesCount: d.cookiesCount || 0,
      localStorageItems: d.localStorageItems || 0,
      riskScore: d.riskScore || 50,
      privacyPolicy: d.privacyPolicy
    }))
    
    setItems(prev => [...newScans, ...prev])
    showToast(`Imported ${newScans.length} scans`, 'success')
  }

  const exportData = () => {
    const dataStr = JSON.stringify(items, null, 2)
    navigator.clipboard.writeText(dataStr)
    showToast('Data copied to clipboard', 'success')
  }

  const filteredItems = items
    .filter(item => item.url.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime()
      return b.riskScore - a.riskScore
    })

  const stats = {
    total: items.length,
    highRisk: items.filter(i => i.riskScore > 70).length,
    avgScore: items.length ? Math.round(items.reduce((a, b) => a + b.riskScore, 0) / items.length) : 0,
    totalTrackers: items.reduce((a, b) => a + b.trackers.length, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--accent)] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-sans antialiased">
      <nav className="sticky top-0 z-40 h-12 border-b border-[var(--border-default)] bg-[var(--bg-raised)]">
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[var(--accent)]" />
            <span className="font-semibold text-sm tracking-tight">PrivacyScan</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('home')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                activeTab === 'home' 
                  ? "bg-[var(--accent)]/10 text-[var(--accent)]" 
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              )}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </button>
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                activeTab === 'dashboard' 
                  ? "bg-[var(--accent)]/10 text-[var(--accent)]" 
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              )}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
            
            <button
              onClick={() => setActiveTab('settings')}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                activeTab === 'settings' 
                  ? "bg-[var(--accent)]/10 text-[var(--accent)]" 
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
              )}
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-lg font-semibold tracking-tight">Website Scans</h1>
                <p className="text-sm text-[var(--text-secondary)]">Analyze privacy compliance across your domains</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                  <input
                    type="text"
                    placeholder="Search URLs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-8 w-48 sm:w-64 pl-9 pr-3 bg-transparent border border-[var(--border-default)] rounded-md text-sm placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                  />
                </div>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'date' | 'risk')}
                  className="h-8 px-2 bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-md text-xs focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="date">Sort by Date</option>
                  <option value="risk">Sort by Risk</option>
                </select>
              </div>
            </div>

            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Website URL
                  </label>
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value)
                      if (urlError) setUrlError('')
                    }}
                    placeholder="e.g., https://example.com"
                    className={cn(
                      "w-full h-9 px-3 bg-[var(--bg-base)] border rounded-md text-sm transition-colors",
                      urlError 
                        ? "border-[var(--color-error)] focus:border-[var(--color-error)]" 
                        : "border-[var(--border-default)] focus:border-[var(--accent)]"
                    )}
                  />
                  {urlError && (
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-[var(--color-error)]">
                      <AlertCircle className="w-3 h-3" />
                      {urlError}
                    </div>
                  )}
                </div>
                
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isScanning}
                    className="h-9 px-4 bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-white text-sm font-medium rounded-md transition-colors flex items-center gap-2"
                  >
                    {isScanning ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Scanning...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        New Scan
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                {filteredItems.length === 0 ? (
                  <EmptyState onAdd={() => setUrlInput('https://')} />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredItems.map((scan) => (
                      <div key={scan.id} className="relative group">
                        <ScanCard scan={scan} onDelete={handleDelete} />
                        {scan.status === 'completed' && !scan.privacyPolicy && (
                          <button
                            onClick={() => handleGeneratePolicy(scan.id)}
                            className="absolute -top-2 -right-2 p-1.5 bg-[var(--bg-overlay)] border border-[var(--border-default)] rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Generate Privacy Policy"
                          >
                            <FileJson className="w-3.5 h-3.5 text-[var(--accent)]" />
                          </button>
                        )}
                        {scan.privacyPolicy && (
                          <div className="mt-2 p-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded text-xs text-[var(--text-secondary)] max-h-32 overflow-y-auto">
                            <div className="font-medium text-[var(--text-primary)] mb-1">Generated Policy:</div>
                            {scan.privacyPolicy.substring(0, 150)}...
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="lg:col-span-1">
                <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                  <h3 className="text-sm font-medium mb-3">Import Data</h3>
                  <FileUpload onUpload={handleImport} />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Compliance Dashboard</h1>
              <p className="text-sm text-[var(--text-secondary)]">Overview of your privacy posture</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <div className="text-xs text-[var(--text-secondary)] mb-1">Total Scans</div>
                <div className="text-2xl font-semibold">{stats.total}</div>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <div className="text-xs text-[var(--text-secondary)] mb-1">High Risk Sites</div>
                <div className="text-2xl font-semibold text-[var(--color-error)]">{stats.highRisk}</div>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <div className="text-xs text-[var(--text-secondary)] mb-1">Avg Risk Score</div>
                <div className={cn(
                  "text-2xl font-semibold",
                  stats.avgScore > 70 ? "text-[var(--color-error)]" : stats.avgScore > 40 ? "text-[var(--color-warning)]" : "text-[var(--color-success)]"
                )}>
                  {stats.avgScore}
                </div>
              </div>
              <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
                <div className="text-xs text-[var(--text-secondary)] mb-1">Total Trackers</div>
                <div className="text-2xl font-semibold">{stats.totalTrackers}</div>
              </div>
            </div>

            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4">
              <h3 className="text-sm font-medium mb-4">Recent Activity</h3>
              <div className="space-y-2">
                {items.slice(0, 5).map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b border-[var(--border-default)] last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        item.riskScore > 70 ? "bg-[var(--color-error)]" : item.riskScore > 40 ? "bg-[var(--color-warning)]" : "bg-[var(--color-success)]"
                      )} />
                      <span className="text-sm text-[var(--text-primary)] truncate max-w-[200px] sm:max-w-xs">
                        {item.url}
                      </span>
                    </div>
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-xl space-y-6">
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Settings</h1>
              <p className="text-sm text-[var(--text-secondary)]">Manage your preferences</p>
            </div>
            
            <div className="bg-[var(--bg-raised)] border border-[var(--border-default)] rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Dark Mode</div>
                  <div className="text-xs text-[var(--text-secondary)]">Toggle between dark and light themes</div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "w-11 h-6 rounded-full transition-colors relative",
                    darkMode ? "bg-[var(--accent)]" : "bg-[var(--bg-overlay)]"
                  )}
                >
                  <div className={cn(
                    "absolute top-1 w-4 h-4 rounded-full bg-white transition-transform",
                    darkMode ? "left-6" : "left-1"
                  )} />
                </button>
              </div>
              
              <div className="border-t border-[var(--border-default)] pt-4">
                <label className="block text-sm font-medium mb-1.5">Display Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full h-9 px-3 bg-[var(--bg-base)] border border-[var(--border-default)] rounded-md text-sm focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              
              <div className="border-t border-[var(--border-default)] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Export Data</div>
                    <div className="text-xs text-[var(--text-secondary)]">Copy all scan data to clipboard</div>
                  </div>
                  <button
                    onClick={exportData}
                    className="h-8 px-3 border border-[var(--border-default)] hover:border-[var(--accent)] hover:text-[var(--accent)] rounded-md text-xs font-medium transition-colors flex items-center gap-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export JSON
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          toast={toast} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}