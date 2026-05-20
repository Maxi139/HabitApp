import { useMemo } from 'react'
import { MemoryCard } from '@/components/gallery/MemoryCard'
import { formatMonthLabel } from '@/lib/date'
import * as storage from '@/lib/storage'
import type { DailyEntry } from '@/types'

export function MemoryGalleryScreen() {
  const grouped = useMemo(() => {
    const months = storage.getAllMonthKeys().sort((a, b) => b.localeCompare(a))
    return months.map(mk => ({
      mk,
      label: formatMonthLabel(mk),
      entries: storage.getEntries(mk).sort((a: DailyEntry, b: DailyEntry) => b.date.localeCompare(a.date)),
    })).filter(g => g.entries.length > 0)
  }, [])

  const totalEntries = grouped.reduce((s, g) => s + g.entries.length, 0)

  return (
    <div className="flex flex-col gap-5">
      <div className="pt-2">
        <h1 className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink leading-none">
          Erinnerungen
        </h1>
        <p className="text-sm font-bold text-clay-ink/50 dark:text-clay-dark-ink/50 mt-0.5">
          {totalEntries} Eintrag{totalEntries !== 1 ? 'e' : ''}
        </p>
      </div>

      {grouped.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-clay-ink/40 dark:text-clay-dark-ink/40">
          <span className="text-6xl">📖</span>
          <p className="font-bold text-center">Noch keine Einträge. Schreib heute deinen ersten!</p>
        </div>
      )}

      {grouped.map(({ mk, label, entries }) => (
        <div key={mk} className="flex flex-col gap-2">
          <h2 className="font-display text-xl text-clay-ink dark:text-clay-dark-ink">{label}</h2>
          {entries.map((entry, i) => (
            <MemoryCard key={entry.date} entry={entry} index={i} />
          ))}
        </div>
      ))}
    </div>
  )
}
