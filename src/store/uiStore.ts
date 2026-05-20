import { create } from 'zustand'
import type { Screen, Theme, MonthKey } from '@/types'
import { getTheme, setTheme } from '@/lib/storage'

type UIState = {
  activeScreen: Screen
  recapVisible: boolean
  recapMonthKey: MonthKey | null
  theme: Theme
  aiOpen: boolean

  setScreen: (s: Screen) => void
  showRecap: (mk: MonthKey) => void
  dismissRecap: () => void
  toggleTheme: () => void
  setAiOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set, get) => ({
  activeScreen: 'today',
  recapVisible: false,
  recapMonthKey: null,
  theme: getTheme(),
  aiOpen: false,

  setScreen: (s) => set({ activeScreen: s }),

  showRecap: (mk) => set({ recapVisible: true, recapMonthKey: mk }),

  dismissRecap: () => set({ recapVisible: false, recapMonthKey: null }),

  toggleTheme() {
    const next: Theme = get().theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    if (next === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.setAttribute('data-theme', 'light')
    }
    set({ theme: next })
  },

  setAiOpen: (open) => set({ aiOpen: open }),
}))
