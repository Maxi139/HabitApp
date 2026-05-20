import { useAppStore } from '@/store/appStore'
import { useToast } from '@/components/ui/Toast'
import { PointsDisplay } from '@/components/today/PointsDisplay'
import { MemoryInput } from '@/components/today/MemoryInput'
import { HabitToggleList } from '@/components/today/HabitToggleList'
import { ClayButton } from '@/components/ui/ClayButton'
import { formatDisplayDate } from '@/lib/date'

export function TodayScreen() {
  const { habits, todayEntry, toggleHabit, setMemory, saveEntry } = useAppStore()
  const { toast } = useToast()

  function handleSave() {
    saveEntry()
    toast('Eintrag gespeichert! 🌟')
  }

  if (!todayEntry) return null

  const alreadySaved = !!todayEntry.memory || todayEntry.habitsDone.length > 0

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink leading-none">
            Heute
          </h1>
          <p className="text-sm font-bold text-clay-ink/50 dark:text-clay-dark-ink/50 mt-0.5">
            {formatDisplayDate(todayEntry.date)}
          </p>
        </div>
        <PointsDisplay points={todayEntry.totalPoints} />
      </div>

      <MemoryInput
        value={todayEntry.memory}
        onChange={setMemory}
      />

      <div className="flex flex-col gap-3">
        <h2 className="font-display text-xl text-clay-ink dark:text-clay-dark-ink">
          Habits
        </h2>
        <HabitToggleList
          habits={habits}
          checkedIds={todayEntry.habitsDone}
          onToggle={toggleHabit}
        />
      </div>

      <ClayButton
        variant="mint"
        size="lg"
        fullWidth
        onClick={handleSave}
        className="mt-2"
      >
        {alreadySaved ? '💾 Aktualisieren' : '✨ Eintrag speichern'}
      </ClayButton>
    </div>
  )
}
