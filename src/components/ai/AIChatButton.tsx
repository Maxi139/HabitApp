import { motion } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'

export function AIChatButton() {
  const { setAiOpen, aiOpen } = useUIStore()
  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.08 }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      onClick={() => setAiOpen(!aiOpen)}
      className="fixed bottom-[5.5rem] right-4 z-50 w-14 h-14 rounded-full bg-clay-lilac dark:bg-clay-dark-lilac shadow-clay-float flex items-center justify-center text-2xl cursor-pointer"
      aria-label="KI Coach öffnen"
    >
      ✨
    </motion.button>
  )
}
