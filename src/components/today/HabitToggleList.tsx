import { motion, AnimatePresence } from 'framer-motion'
import { HabitToggle } from './HabitToggle'
import type { HabitTemplate } from '@/types'

type Props = {
  habits: HabitTemplate[]
  checkedIds: string[]
  onToggle: (id: string) => void
}

const container = {
  animate: { transition: { staggerChildren: 0.06 } },
}
const item = {
  initial: { opacity: 0, y: 16, scale: 0.92 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 360, damping: 24 } },
}

export function HabitToggleList({ habits, checkedIds, onToggle }: Props) {
  if (habits.length === 0) {
    return (
      <div className="text-center py-8 text-clay-ink/50 dark:text-clay-dark-ink/50 font-semibold">
        <p className="text-3xl mb-2">⚙️</p>
        <p>Noch keine Habits. Geh zu "Habits" um welche hinzuzufügen.</p>
      </div>
    )
  }

  return (
    <motion.div
      className="flex flex-col gap-2"
      variants={container}
      initial="initial"
      animate="animate"
    >
      <AnimatePresence>
        {habits.map(h => (
          <motion.div key={h.id} variants={item}>
            <HabitToggle
              habit={h}
              checked={checkedIds.includes(h.id)}
              onToggle={() => onToggle(h.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
