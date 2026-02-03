import { ref } from 'vue'

export interface HistoryItem {
  id: string
  code: string
  theme: string
  timestamp: number
}

const STORAGE_KEY = 'mermaid-editor-history'
const MAX_HISTORY = 50

export function useHistory() {
  const history = ref<HistoryItem[]>([])

  const loadHistory = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        history.value = JSON.parse(stored)
      } catch (e) {
        console.error('Failed to parse history', e)
        history.value = []
      }
    }
  }

  const saveSession = (code: string, theme: string) => {
    // Avoid saving duplicates if the latest entry is the same
    if (history.value.length > 0) {
      const latest = history.value[0]
      if (latest && latest.code === code && latest.theme === theme) {
        return
      }
    }

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      code,
      theme,
      timestamp: Date.now()
    }

    history.value = [newItem, ...history.value].slice(0, MAX_HISTORY)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history.value))
  }

  const clearHistory = () => {
    history.value = []
    localStorage.removeItem(STORAGE_KEY)
  }

  // Load on initialization if in browser
  if (typeof window !== 'undefined') {
    loadHistory()
  }

  return {
    history,
    saveSession,
    clearHistory
  }
}
