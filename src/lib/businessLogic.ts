import type { HabitTemplate, DailyEntry, MonthKey, MonthlyStats, MonthChangeResult } from '@/types'
import { todayKey, monthKey, previousMonthKey, prevDayKey } from './date'
import * as storage from './storage'

export function calculateTotalPoints(habits: HabitTemplate[], doneIds: string[]): number {
  return habits
    .filter(h => doneIds.includes(h.id))
    .reduce((sum, h) => sum + h.points, 0)
}

export function calculateStreak(allEntries: DailyEntry[]): number {
  if (allEntries.length === 0) return 0
  const sorted = [...allEntries].sort((a, b) => b.date.localeCompare(a.date))
  let streak = 0
  let cursor = todayKey()
  for (const entry of sorted) {
    if (entry.date === cursor) {
      streak++
      cursor = prevDayKey(cursor)
    } else if (entry.date < cursor) {
      break
    }
  }
  return streak
}

export function buildMonthlyStats(mk: MonthKey): MonthlyStats {
  const entries = storage.getEntries(mk)
  const habits = storage.getHabits(mk)
  const totalPoints = entries.reduce((s, e) => s + e.totalPoints, 0)
  const sorted = [...entries].sort((a, b) => b.totalPoints - a.totalPoints)
  const completionByHabit: Record<string, number> = {}
  habits.forEach(h => { completionByHabit[h.id] = 0 })
  entries.forEach(e => e.habitsDone.forEach(id => {
    completionByHabit[id] = (completionByHabit[id] ?? 0) + 1
  }))
  // Global streak across all months
  const allMonths = storage.getAllMonthKeys()
  const allEntries = allMonths.flatMap(m => storage.getEntries(m))
  const streak = calculateStreak(allEntries)
  return {
    monthKey: mk,
    totalPoints,
    entryCount: entries.length,
    bestDay: sorted[0] ?? null,
    worstDay: sorted[sorted.length - 1] ?? null,
    completionByHabit,
    memories: entries.sort((a, b) => b.date.localeCompare(a.date)),
    streak,
  }
}

export function detectMonthChange(): MonthChangeResult {
  const current = monthKey()
  const last = storage.getLastOpenMonth()

  if (!last) {
    storage.setLastOpenMonth(current)
    return { isNewMonth: false, previousMonthKey: null, shouldShowRecap: false, shouldShowSetup: true }
  }

  if (last === current) {
    return { isNewMonth: false, previousMonthKey: null, shouldShowRecap: false, shouldShowSetup: false }
  }

  const prevMk = last
  const prevEntries = storage.getEntries(prevMk)
  storage.setLastOpenMonth(current)
  return {
    isNewMonth: true,
    previousMonthKey: prevMk,
    shouldShowRecap: prevEntries.length > 0,
    shouldShowSetup: true,
  }
}

export function initializeMonth(mk: MonthKey): void {
  const existing = storage.getHabits(mk)
  if (existing.length > 0) return
  const prevMk = previousMonthKey(mk)
  const prev = storage.getHabits(prevMk)
  if (prev.length > 0) {
    storage.setHabits(mk, prev.map(h => ({ ...h, id: crypto.randomUUID() })))
  }
}
