import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/appStore'
import { useToast } from '@/components/ui/Toast'
import { HabitList } from '@/components/setup/HabitList'
import { AddHabitButton } from '@/components/setup/AddHabitButton'
import { HabitSuggestions } from '@/components/setup/HabitSuggestions'
import { ClayButton } from '@/components/ui/ClayButton'
import { formatMonthLabel } from '@/lib/date'
import { monthKey } from '@/lib/date'
import type { HabitTemplate } from '@/types'

export function MonthlySetupScreen() {
  const { habits, locked, updateHabits } = useAppStore()
  const { toast } = useToast()
  const [localHabits, setLocalHabits] = useState<HabitTemplate[]>(habits)
  const mk = monthKey()

  function addBlank() {
    const newHabit: HabitTemplate = {
      id: crypto.randomUUID(),
      name: '',
      emoji: '⭐',
      points: 1,
      order: localHabits.length,
    }
    setLocalHabits(h => [...h, newHabit])
  }

  function addSuggestion(s: Omit<HabitTemplate, 'id' | 'order'>) {
    const newHabit: HabitTemplate = {
      ...s, id: crypto.randomUUID(), order: localHabits.length,
    }
    setLocalHabits(h => [...h, newHabit])
  }

  function handleSave() {
    const valid = localHabits.filter(h => h.name.trim())
    updateHabits(valid.map((h, i) => ({ ...h, order: i })))
    toast('Habits gespeichert! ⚙️')
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="pt-2">
        <h1 className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink leading-none">
          Meine Habits
        </h1>
        <p className="text-sm font-bold text-clay-ink/50 dark:text-clay-dark-ink/50 mt-0.5">
          {formatMonthLabel(mk)}
        </p>
      </div>

      <AnimatePresence>
        {locked && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-clay-pink/30 dark:bg-clay-dark-pink/20 rounded-clay p-4 flex gap-3 items-center shadow-clay"
          >
            <span className="text-2xl">🔒</span>
            <div>
              <p className="font-bold text-clay-ink dark:text-clay-dark-ink text-sm">
                Dieser Monat ist gesperrt
              </p>
              <p className="text-xs text-clay-ink/60 dark:text-clay-dark-ink/60 mt-0.5">
                Du hast bereits deinen ersten Eintrag gemacht. Nächsten Monat kannst du die Habits wieder anpassen.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <HabitList
        habits={locked ? habits : localHabits}
        onChange={setLocalHabits}
        disabled={locked}
      />

      {!locked && (
        <>
          <AddHabitButton onClick={addBlank} />
          <HabitSuggestions onAdd={addSuggestion} />
          <ClayButton variant="mint" size="lg" fullWidth onClick={handleSave}>
            💾 Habits speichern
          </ClayButton>
        </>
      )}
    </div>
  )
}
