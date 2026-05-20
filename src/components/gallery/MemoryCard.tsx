import { motion } from 'framer-motion'
import { formatDisplayDate } from '@/lib/date'
import type { DailyEntry } from '@/types'

type Props = { entry: DailyEntry; index: number }

export function MemoryCard({ entry, index }: Props) {
  const isPositive = entry.totalPoints >= 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, type: 'spring', stiffness: 300, damping: 24 }}
      className="bg-white dark:bg-clay-dark-surface rounded-clay shadow-clay p-4 flex flex-col gap-2"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm font-bold text-clay-ink/60 dark:text-clay-dark-ink/60">
          {formatDisplayDate(entry.date)}
        </span>
        <span className={`text-sm font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${
          isPositive
            ? 'bg-clay-mint/40 text-clay-ink dark:bg-clay-dark-mint/30 dark:text-clay-dark-ink'
            : 'bg-clay-pink/40 text-clay-ink dark:bg-clay-dark-pink/30 dark:text-clay-dark-ink'
        }`}>
          {isPositive ? '+' : ''}{entry.totalPoints} ⭐
        </span>
      </div>
      {entry.memory && (
        <p className="font-semibold text-clay-ink dark:text-clay-dark-ink leading-relaxed text-sm">
          "{entry.memory}"
        </p>
      )}
      {!entry.memory && (
        <p className="text-clay-ink/30 dark:text-clay-dark-ink/30 text-sm italic">Keine Erinnerung</p>
      )}
    </motion.div>
  )
}
