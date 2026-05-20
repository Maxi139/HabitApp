import { motion } from 'framer-motion'
import { ClayInput } from '@/components/ui/ClayInput'
import { EmojiPicker } from '@/components/ui/EmojiPicker'
import type { HabitTemplate } from '@/types'

type Props = {
  habit: HabitTemplate
  index: number
  total: number
  onChange: (h: HabitTemplate) => void
  onDelete: () => void
  onMoveUp: () => void
  onMoveDown: () => void
}

export function HabitRow({ habit, index, total, onChange, onDelete, onMoveUp, onMoveDown }: Props) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex items-center gap-2 bg-white dark:bg-clay-dark-surface rounded-clay shadow-clay p-3"
    >
      <EmojiPicker value={habit.emoji} onChange={e => onChange({ ...habit, emoji: e })} />

      <ClayInput
        value={habit.name}
        onChange={e => onChange({ ...habit, name: e.target.value })}
        placeholder="Habit Name"
        className="flex-1 text-sm py-2"
        maxLength={30}
      />

      {/* Points stepper */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onChange({ ...habit, points: habit.points - 1 })}
          className="w-7 h-7 rounded-full bg-clay-pink/50 dark:bg-clay-dark-pink/40 font-bold text-clay-ink dark:text-clay-dark-ink cursor-pointer flex items-center justify-center text-base"
          type="button"
        >−</motion.button>
        <span className={`w-8 text-center font-bold text-sm ${habit.points >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
          {habit.points >= 0 ? '+' : ''}{habit.points}
        </span>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => onChange({ ...habit, points: habit.points + 1 })}
          className="w-7 h-7 rounded-full bg-clay-mint/50 dark:bg-clay-dark-mint/40 font-bold text-clay-ink dark:text-clay-dark-ink cursor-pointer flex items-center justify-center text-base"
          type="button"
        >+</motion.button>
      </div>

      {/* Move + delete */}
      <div className="flex flex-col gap-0.5">
        <motion.button whileTap={{ scale: 0.85 }} onClick={onMoveUp} disabled={index === 0}
          className="text-xs disabled:opacity-20 cursor-pointer" type="button">▲</motion.button>
        <motion.button whileTap={{ scale: 0.85 }} onClick={onMoveDown} disabled={index === total - 1}
          className="text-xs disabled:opacity-20 cursor-pointer" type="button">▼</motion.button>
      </div>

      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={onDelete}
        className="text-clay-pink dark:text-clay-dark-pink font-bold cursor-pointer text-lg leading-none flex-shrink-0"
        type="button"
      >×</motion.button>
    </motion.div>
  )
}
