import { ref, onMounted } from 'vue'

export interface HistoryItem {
  code: string
  theme: string
  timestamp: number
}

const STORAGE_KEY = 'mermaid_history'
const MAX_HISTORY = 50

export function useHistory() {
  const history = ref<HistoryItem[]>([])

  const loadHistory = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        history.value = JSON.parse(stored)
      } catch (e) {
        console.error('Failed to parse history from localStorage', e)
        history.value = []
      }
    }
  }

  const saveSession = (code: string, theme: string) => {
    const newItem: HistoryItem = {
      code,
      theme,
      timestamp: Date.now()
    }
    
    // Avoid duplicates if same code and theme as latest
    if (history.value.length > 0) {
        const latest = history.value[0]
        if (latest.code === code && latest.theme === theme) {
            return;
        }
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
