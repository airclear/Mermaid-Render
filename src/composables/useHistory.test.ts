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
    expect(history.value[0].code).toBe('graph TD; A-->B;')
    expect(history.value[0].theme).toBe('zinc-light')
    expect(history.value[0].timestamp).toBeDefined()
  })

  it('persists history to localStorage', () => {
    const { saveSession } = useHistory()
    saveSession('test code', 'dark')
    
    const stored = JSON.parse(localStorage.getItem('mermaid_history') || '[]')
    expect(stored.length).toBe(1)
    expect(stored[0].code).toBe('test code')
  })

  it('loads history from localStorage on initialization', () => {
    const mockHistory = [{ code: 'old code', theme: 'light', timestamp: Date.now() }]
    localStorage.setItem('mermaid_history', JSON.stringify(mockHistory))
    
    const { history } = useHistory()
    expect(history.value.length).toBe(1)
    expect(history.value[0].code).toBe('old code')
  })
})
