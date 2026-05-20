import { AnimatePresence } from 'framer-motion'
import { HabitRow } from './HabitRow'
import type { HabitTemplate } from '@/types'

type Props = {
  habits: HabitTemplate[]
  onChange: (habits: HabitTemplate[]) => void
  disabled?: boolean
}

export function HabitList({ habits, onChange, disabled }: Props) {
  function update(index: number, h: HabitTemplate) {
    const next = [...habits]
    next[index] = h
    onChange(next)
  }

  function remove(index: number) {
    onChange(habits.filter((_, i) => i !== index))
  }

  function moveUp(index: number) {
    if (index === 0) return
    const next = [...habits]
    ;[next[index - 1], next[index]] = [next[index], next[index - 1]]
    onChange(next.map((h, i) => ({ ...h, order: i })))
  }

  function moveDown(index: number) {
    if (index === habits.length - 1) return
    const next = [...habits]
    ;[next[index], next[index + 1]] = [next[index + 1], next[index]]
    onChange(next.map((h, i) => ({ ...h, order: i })))
  }

  if (disabled) {
    return (
      <div className="flex flex-col gap-2">
        {habits.map(h => (
          <div key={h.id} className="flex items-center gap-3 bg-white dark:bg-clay-dark-surface rounded-clay shadow-clay p-3.5 opacity-70">
            <span className="text-2xl">{h.emoji}</span>
            <span className="flex-1 font-bold text-clay-ink dark:text-clay-dark-ink">{h.name}</span>
            <span className={`font-bold ${h.points >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
              {h.points >= 0 ? '+' : ''}{h.points}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <AnimatePresence>
        {habits.map((h, i) => (
          <HabitRow
            key={h.id}
            habit={h}
            index={i}
            total={habits.length}
            onChange={updated => update(i, updated)}
            onDelete={() => remove(i)}
            onMoveUp={() => moveUp(i)}
            onMoveDown={() => moveDown(i)}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
