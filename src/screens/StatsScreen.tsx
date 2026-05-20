import { useRef } from 'react'
import { useAppStore } from '@/store/appStore'
import { useToast } from '@/components/ui/Toast'
import { StatCard } from '@/components/stats/StatCard'
import { StreakCounter } from '@/components/stats/StreakCounter'
import { DailyPointsChart } from '@/components/stats/DailyPointsChart'
import { CompletionBarChart } from '@/components/stats/CompletionBarChart'
import { ClayCard } from '@/components/ui/ClayCard'
import { ClayButton } from '@/components/ui/ClayButton'
import { buildMonthlyStats, calculateStreak } from '@/lib/businessLogic'
import { monthKey, formatMonthLabel } from '@/lib/date'
import { exportData, importData } from '@/lib/exportImport'
import * as storage from '@/lib/storage'

export function StatsScreen() {
  const { habits } = useAppStore()
  const { toast } = useToast()
  const fileRef = useRef<HTMLInputElement>(null)
  const mk = monthKey()
  const stats = buildMonthlyStats(mk)
  const allMonths = storage.getAllMonthKeys()
  const allEntries = allMonths.flatMap(m => storage.getEntries(m))
  const streak = calculateStreak(allEntries)
  const allTimePoints = allEntries.reduce((s, e) => s + e.totalPoints, 0)

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const result = await importData(file)
    if (result.ok) toast('Import erfolgreich! 📥')
    else toast(`Fehler: ${result.error}`, 'error')
    e.target.value = ''
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="pt-2">
        <h1 className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink leading-none">Stats</h1>
        <p className="text-sm font-bold text-clay-ink/50 dark:text-clay-dark-ink/50 mt-0.5">
          {formatMonthLabel(mk)}
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 gap-3">
        <StreakCounter streak={streak} />
        <div className="flex flex-col gap-3">
          <StatCard
            icon="⭐"
            label="Punkte diesen Monat"
            value={`${stats.totalPoints >= 0 ? '+' : ''}${stats.totalPoints}`}
            color="mint"
          />
          <StatCard
            icon="📅"
            label="Einträge"
            value={`${stats.entryCount}`}
            color="lilac"
          />
        </div>
      </div>

      <StatCard
        icon="🏆"
        label="Punkte gesamt (alle Zeit)"
        value={`${allTimePoints >= 0 ? '+' : ''}${allTimePoints}`}
        color="pink"
        sub={`Über ${allMonths.length} Monat${allMonths.length !== 1 ? 'e' : ''}`}
      />

      {/* Charts */}
      <ClayCard>
        <h2 className="font-display text-lg text-clay-ink dark:text-clay-dark-ink mb-3">
          Tages-Punkte
        </h2>
        <DailyPointsChart entries={stats.memories} />
      </ClayCard>

      <ClayCard>
        <h2 className="font-display text-lg text-clay-ink dark:text-clay-dark-ink mb-3">
          Habit-Abschlussrate
        </h2>
        <CompletionBarChart
          habits={habits}
          completionByHabit={stats.completionByHabit}
          entryCount={stats.entryCount}
        />
      </ClayCard>

      {/* Best/Worst */}
      {stats.bestDay && stats.bestDay !== stats.worstDay && (
        <div className="grid grid-cols-2 gap-3">
          <ClayCard color="mint">
            <p className="text-xs font-bold text-clay-ink/60">Bester Tag</p>
            <p className="font-display text-xl text-clay-ink">+{stats.bestDay.totalPoints}</p>
            <p className="text-xs font-semibold text-clay-ink/70 mt-1 line-clamp-2">
              {stats.bestDay.memory || '–'}
            </p>
          </ClayCard>
          {stats.worstDay && (
            <ClayCard color="pink">
              <p className="text-xs font-bold text-clay-ink/60">Schlechtester Tag</p>
              <p className="font-display text-xl text-clay-ink">{stats.worstDay.totalPoints}</p>
              <p className="text-xs font-semibold text-clay-ink/70 mt-1 line-clamp-2">
                {stats.worstDay.memory || '–'}
              </p>
            </ClayCard>
          )}
        </div>
      )}

      {/* Export/Import */}
      <ClayCard>
        <h2 className="font-display text-lg text-clay-ink dark:text-clay-dark-ink mb-3">
          Backup
        </h2>
        <p className="text-xs text-clay-ink/50 dark:text-clay-dark-ink/50 font-semibold mb-3">
          Sichere deine Daten regelmäßig, da der Browser den Speicher leeren kann.
        </p>
        <div className="flex gap-2">
          <ClayButton variant="mint" size="sm" onClick={exportData} className="flex-1">
            📤 Exportieren
          </ClayButton>
          <ClayButton variant="lilac" size="sm" onClick={() => fileRef.current?.click()} className="flex-1">
            📥 Importieren
          </ClayButton>
        </div>
        <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
      </ClayCard>
    </div>
  )
}
