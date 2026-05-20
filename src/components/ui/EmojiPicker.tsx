import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const EMOJIS = [
  '🏃','💧','📚','🧘','🛌','☕','🍷','🏋️','🚶','🍔',
  '🥗','🎸','✏️','💻','🎯','🧹','📞','💊','🌿','🎨',
  '🚴','🏊','🥤','😴','🍎','🍕','🎮','📺','🚗','✈️',
]

type Props = {
  value: string
  onChange: (emoji: string) => void
}

export function EmojiPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(o => !o)}
        className="text-2xl w-10 h-10 rounded-clay flex items-center justify-center bg-clay-muted dark:bg-clay-dark-muted shadow-clay-well cursor-pointer"
        type="button"
      >
        {value}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: -8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className={cn(
              'absolute z-50 top-12 left-0',
              'bg-white dark:bg-clay-dark-surface shadow-clay-float rounded-clay p-2',
              'grid grid-cols-6 gap-1 w-52',
            )}
          >
            {EMOJIS.map(e => (
              <motion.button
                key={e}
                whileTap={{ scale: 0.85 }}
                onClick={() => { onChange(e); setOpen(false) }}
                className={cn(
                  'text-xl w-8 h-8 rounded-lg cursor-pointer hover:bg-clay-mint/30 flex items-center justify-center',
                  value === e && 'bg-clay-mint/40',
                )}
                type="button"
              >
                {e}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
