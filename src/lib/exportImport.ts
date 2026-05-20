import { z } from 'zod'
import type { AppBackup, MonthKey } from '@/types'
import * as storage from './storage'
import { todayKey } from './date'

export function exportData(): void {
  const months = storage.getAllMonthKeys()
  const backup: AppBackup = {
    version: 1,
    exportedAt: todayKey(),
    habits: {},
    entries: {},
    locks: {},
  }
  months.forEach(mk => {
    backup.habits[mk] = storage.getHabits(mk)
    backup.entries[mk] = storage.getEntries(mk)
    backup.locks[mk] = storage.getLock(mk)
  })
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `tagebuch-backup-${todayKey()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

const HabitSchema = z.object({
  id: z.string(), name: z.string(), emoji: z.string(), points: z.number(), order: z.number(),
})
const EntrySchema = z.object({
  date: z.string(), memory: z.string(), habitsDone: z.array(z.string()), totalPoints: z.number(),
})
// Zod v4: z.record requires (keyType, valueType)
const BackupSchema = z.object({
  version: z.number(),
  habits: z.record(z.string(), z.array(HabitSchema)),
  entries: z.record(z.string(), z.array(EntrySchema)),
  locks: z.record(z.string(), z.boolean()),
})

type ParsedBackup = z.infer<typeof BackupSchema>

export async function importData(file: File): Promise<{ ok: boolean; error?: string }> {
  try {
    const text = await file.text()
    const raw = JSON.parse(text) as unknown
    const parsed = BackupSchema.safeParse(raw)
    if (!parsed.success) return { ok: false, error: 'Ungültiges Format' }
    const backup: ParsedBackup = parsed.data
    const months = new Set<MonthKey>([
      ...Object.keys(backup.habits),
      ...Object.keys(backup.entries),
    ])
    months.forEach(mk => {
      const h = backup.habits[mk]
      if (h) storage.setHabits(mk, h)
      const e = backup.entries[mk]
      if (e) storage.setEntries(mk, e)
      const l = backup.locks[mk]
      if (l !== undefined) storage.setLock(mk, l)
    })
    return { ok: true }
  } catch {
    return { ok: false, error: 'Datei konnte nicht gelesen werden' }
  }
}
