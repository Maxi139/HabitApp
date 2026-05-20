import { motion } from 'framer-motion'
import { ClayToggle } from '@/components/ui/ClayToggle'
import { cn } from '@/lib/utils'
import type { HabitTemplate } from '@/types'

type Props = {
  habit: HabitTemplate
  checked: boolean
  onToggle: () => void
}

export function HabitToggle({ habit, checked, onToggle }: Props) {
  const isPositive = habit.points >= 0

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={onToggle}
      className={cn(
        'flex items-center gap-3 rounded-clay p-3.5 cursor-pointer select-none',
        'shadow-clay transition-all duration-200',
        checked
          ? isPositive
            ? 'bg-clay-mint/60 dark:bg-clay-dark-mint/30'
            : 'bg-clay-pink/60 dark:bg-clay-dark-pink/30'
          : 'bg-white dark:bg-clay-dark-surface',
      )}
    >
      <span className="text-2xl flex-shrink-0">{habit.emoji}</span>
      <span className="flex-1 font-bold text-clay-ink dark:text-clay-dark-ink text-base">
        {habit.name}
      </span>
      <span className={cn(
        'text-sm font-bold px-2 py-0.5 rounded-full',
        isPositive
          ? 'bg-clay-mint/40 text-clay-ink dark:bg-clay-dark-mint/40 dark:text-clay-dark-ink'
          : 'bg-clay-pink/40 text-clay-ink dark:bg-clay-dark-pink/40 dark:text-clay-dark-ink',
      )}>
        {isPositive ? '+' : ''}{habit.points}
      </span>
      <ClayToggle
        checked={checked}
        onChange={onToggle}
        color={isPositive ? 'mint' : 'pink'}
        size="md"
      />
    </motion.div>
  )
}
