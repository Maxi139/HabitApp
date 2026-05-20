import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

type Props = {
  checked: boolean
  onChange: (checked: boolean) => void
  color?: 'mint' | 'pink' | 'lilac'
  size?: 'sm' | 'md'
}

const colors = {
  mint:  'bg-clay-mint dark:bg-clay-dark-mint',
  pink:  'bg-clay-pink dark:bg-clay-dark-pink',
  lilac: 'bg-clay-lilac dark:bg-clay-dark-lilac',
}

const sizes = { sm: 22, md: 28 }

export function ClayToggle({ checked, onChange, color = 'mint', size = 'md' }: Props) {
  const s = sizes[size]
  return (
    <motion.button
      onClick={() => onChange(!checked)}
      whileTap={{ scale: 0.88 }}
      transition={{ type: 'spring', stiffness: 600, damping: 28 }}
      className={cn(
        'rounded-full border-2 flex items-center justify-center cursor-pointer flex-shrink-0',
        'transition-all duration-200',
        checked
          ? [colors[color], 'border-transparent shadow-clay']
          : 'bg-transparent border-clay-ink/25 dark:border-clay-dark-ink/30',
      )}
      style={{ width: s, height: s }}
      aria-checked={checked}
      role="checkbox"
    >
      <AnimatePresence>
        {checked && (
          <motion.svg
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 600, damping: 22 }}
            width={s * 0.55} height={s * 0.55} viewBox="0 0 12 10"
            fill="none"
          >
            <motion.path
              d="M1 5l3.5 3.5L11 1"
              stroke="var(--clay-ink)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.22 }}
            />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
