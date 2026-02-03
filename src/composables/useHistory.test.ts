import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useHistory } from './useHistory'

describe('useHistory', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('initializes with empty history if nothing in localStorage', () => {
    const { history } = useHistory()
    expect(history.value).toEqual([])
  })

  it('adds a new session to history', () => {
    const { history, saveSession } = useHistory()
    saveSession('graph TD; A-->B;', 'zinc-light')
    
    expect(history.value.length).toBe(1)
    const item = history.value[0]
    expect(item).toBeDefined()
    if (item) {
      expect(item.code).toBe('graph TD; A-->B;')
      expect(item.theme).toBe('zinc-light')
      expect(item.timestamp).toBeDefined()
    }
  })

  it('persists history to localStorage', () => {
    const { saveSession } = useHistory()
    saveSession('test code', 'dark')
    
    const stored = JSON.parse(localStorage.getItem('mermaid-editor-history') || '[]')
    expect(stored.length).toBe(1)
    if (stored.length > 0) {
      expect(stored[0].code).toBe('test code')
    }
  })

  it('loads history from localStorage on initialization', () => {
    const mockHistory = [{ code: 'old code', theme: 'light', timestamp: Date.now() }]
    localStorage.setItem('mermaid-editor-history', JSON.stringify(mockHistory))
    
    const { history } = useHistory()
    expect(history.value.length).toBe(1)
    const item = history.value[0]
    expect(item).toBeDefined()
    if (item) {
      expect(item.code).toBe('old code')
    }
  })
})
