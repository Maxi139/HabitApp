import { motion } from 'framer-motion'

type Props = { streak: number }

export function StreakCounter({ streak }: Props) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="flex flex-col items-center gap-1 bg-clay-pink dark:bg-clay-dark-pink rounded-clay-lg shadow-clay p-5"
    >
      <motion.span
        className="text-5xl"
        animate={{ rotate: streak > 0 ? [0, -10, 10, -5, 0] : 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        🔥
      </motion.span>
      <span className="font-display text-4xl text-clay-ink dark:text-clay-dark-ink">{streak}</span>
      <span className="font-bold text-sm text-clay-ink/70 dark:text-clay-dark-ink/70">
        {streak === 1 ? 'Tag Streak' : 'Tage Streak'}
      </span>
    </motion.div>
  )
}
