import { useEffect, useRef } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { useAppStore } from '@/store/appStore'
import { useUIStore } from '@/store/uiStore'
import { detectMonthChange } from '@/lib/businessLogic'
import { monthKey } from '@/lib/date'
import { getTheme, getHabits } from '@/lib/storage'

export default function App() {
  const { loadMonth } = useAppStore()
  const { showRecap, setScreen } = useUIStore()
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    // Apply saved theme
    const theme = getTheme()
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.setAttribute('data-theme', 'light')
    }

    const mk = monthKey()
    const result = detectMonthChange()
    loadMonth(mk)

    if (result.shouldShowRecap && result.previousMonthKey) {
      showRecap(result.previousMonthKey)
    } else if (result.shouldShowSetup || getHabits(mk).length === 0) {
      setScreen('setup')
    }
  }, [loadMonth, showRecap, setScreen])

  return <AppShell />
}
