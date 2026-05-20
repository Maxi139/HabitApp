import type { HabitTemplate, DailyEntry, MonthKey } from '@/types'

function get<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function set<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

// Habits
export const getHabits = (mk: MonthKey): HabitTemplate[] =>
  get<HabitTemplate[]>(`habits_template_${mk}`, [])

export const setHabits = (mk: MonthKey, habits: HabitTemplate[]): void =>
  set(`habits_template_${mk}`, habits)

// Entries
export const getEntries = (mk: MonthKey): DailyEntry[] =>
  get<DailyEntry[]>(`daily_entries_${mk}`, [])

export const setEntries = (mk: MonthKey, entries: DailyEntry[]): void =>
  set(`daily_entries_${mk}`, entries)

// Lock
export const getLock = (mk: MonthKey): boolean =>
  get<boolean>(`monthly_lock_${mk}`, false)

export const setLock = (mk: MonthKey, locked: boolean): void =>
  set(`monthly_lock_${mk}`, locked)

// Last open month
export const getLastOpenMonth = (): MonthKey | null =>
  localStorage.getItem('last_open_month')

export const setLastOpenMonth = (mk: MonthKey): void =>
  localStorage.setItem('last_open_month', mk)

// Theme
export const getTheme = (): 'light' | 'dark' =>
  (localStorage.getItem('theme') as 'light' | 'dark') ?? 'light'

export const setTheme = (t: 'light' | 'dark'): void =>
  localStorage.setItem('theme', t)

// All months with data (for export)
export function getAllMonthKeys(): MonthKey[] {
  const keys = new Set<MonthKey>()
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i) ?? ''
    const m = k.match(/^(?:habits_template|daily_entries|monthly_lock)_(\d{4}-\d{2})$/)
    if (m) keys.add(m[1])
  }
  return Array.from(keys).sort()
}
