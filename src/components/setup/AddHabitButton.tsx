import { motion } from 'framer-motion'

type Props = { onClick: () => void }

export function AddHabitButton({ onClick }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.93 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      type="button"
      className="w-full border-2 border-dashed border-clay-mint dark:border-clay-dark-mint rounded-clay py-3 font-bold text-clay-ink/60 dark:text-clay-dark-ink/60 cursor-pointer hover:bg-clay-mint/10 transition-colors"
    >
      + Eigenes Habit hinzufügen
    </motion.button>
  )
}
