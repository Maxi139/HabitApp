import { create } from 'zustand'
import type { HabitTemplate, DailyEntry, MonthKey } from '@/types'
import * as storage from '@/lib/storage'
import { monthKey, todayKey } from '@/lib/date'
import { calculateTotalPoints, initializeMonth } from '@/lib/businessLogic'

type AppState = {
  // current month habits (reactive copy)
  habits: HabitTemplate[]
  // today's entry draft
  todayEntry: DailyEntry | null
  // whether current month is locked
  locked: boolean

  // actions
  loadMonth: (mk: MonthKey) => void
  updateHabits: (habits: HabitTemplate[]) => void
  toggleHabit: (habitId: string) => void
  setMemory: (memory: string) => void
  saveEntry: () => void
  reloadToday: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  habits: [],
  todayEntry: null,
  locked: false,

  loadMonth(mk) {
    initializeMonth(mk)
    const habits = storage.getHabits(mk)
    const locked = storage.getLock(mk)
    const today = todayKey()
    const entries = storage.getEntries(mk)
    const existing = entries.find(e => e.date === today)
    set({
      habits,
      locked,
      todayEntry: existing ?? { date: today, memory: '', habitsDone: [], totalPoints: 0 },
    })
  },

  updateHabits(habits) {
    const mk = monthKey()
    if (storage.getLock(mk)) return
    storage.setHabits(mk, habits)
    set({ habits })
  },

  toggleHabit(habitId) {
    const { todayEntry, habits } = get()
    if (!todayEntry) return
    const done = todayEntry.habitsDone.includes(habitId)
      ? todayEntry.habitsDone.filter(id => id !== habitId)
      : [...todayEntry.habitsDone, habitId]
    const totalPoints = calculateTotalPoints(habits, done)
    set({ todayEntry: { ...todayEntry, habitsDone: done, totalPoints } })
  },

  setMemory(memory) {
    const { todayEntry } = get()
    if (!todayEntry) return
    set({ todayEntry: { ...todayEntry, memory } })
  },

  saveEntry() {
    const { todayEntry, habits } = get()
    if (!todayEntry) return
    const mk = monthKey()
    const entries = storage.getEntries(mk)
    const idx = entries.findIndex(e => e.date === todayEntry.date)
    const totalPoints = calculateTotalPoints(habits, todayEntry.habitsDone)
    const entry = { ...todayEntry, totalPoints }
    if (idx >= 0) entries[idx] = entry
    else entries.push(entry)
    storage.setEntries(mk, entries)
    if (!storage.getLock(mk)) {
      storage.setLock(mk, true)
      set({ locked: true })
    }
    set({ todayEntry: entry })
  },

  reloadToday() {
    const mk = monthKey()
    const habits = storage.getHabits(mk)
    const locked = storage.getLock(mk)
    const today = todayKey()
    const entries = storage.getEntries(mk)
    const existing = entries.find(e => e.date === today)
    set({
      habits,
      locked,
      todayEntry: existing ?? { date: today, memory: '', habitsDone: [], totalPoints: 0 },
    })
  },
}))
