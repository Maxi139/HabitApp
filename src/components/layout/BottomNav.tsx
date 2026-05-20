import { motion } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { useAppStore } from '@/store/appStore'
import { cn } from '@/lib/utils'
import type { Screen } from '@/types'

const navItems: { screen: Screen; icon: string; label: string }[] = [
  { screen: 'today',   icon: '✍️',  label: 'Heute' },
  { screen: 'setup',   icon: '⚙️',  label: 'Habits' },
  { screen: 'stats',   icon: '📊',  label: 'Stats' },
  { screen: 'gallery', icon: '🗂️',  label: 'Erinnerungen' },
]

export function BottomNav() {
  const { activeScreen, setScreen, theme, toggleTheme } = useUIStore()
  const { locked } = useAppStore()

  return (
    <nav className={cn(
      'fixed bottom-0 left-0 right-0 z-40',
      'flex items-center justify-around gap-1 px-3 py-2 pb-safe',
      'bg-white/90 dark:bg-clay-dark-surface/90 backdrop-blur-md',
      'border-t border-clay-muted dark:border-clay-dark-muted shadow-clay',
    )}>
      {navItems.map(({ screen, icon, label }) => {
        const active = activeScreen === screen
        const showLock = screen === 'setup' && locked
        return (
          <motion.button
            key={screen}
            whileTap={{ scale: 0.88 }}
            onClick={() => setScreen(screen)}
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-clay cursor-pointer',
              'transition-colors duration-200 relative',
              active
                ? 'bg-clay-mint dark:bg-clay-dark-mint text-clay-ink font-bold'
                : 'text-clay-ink/50 dark:text-clay-dark-ink/50',
            )}
          >
            <span className="text-xl leading-none">{icon}</span>
            <span className="text-[10px] font-bold tracking-wide">{label}</span>
            {showLock && (
              <span className="absolute -top-1 -right-1 text-[10px] leading-none">🔒</span>
            )}
          </motion.button>
        )
      })}
      <motion.button
        whileTap={{ scale: 0.88 }}
        onClick={toggleTheme}
        className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-clay cursor-pointer text-clay-ink/50 dark:text-clay-dark-ink/50"
      >
        <span className="text-xl leading-none">{theme === 'dark' ? '☀️' : '🌙'}</span>
        <span className="text-[10px] font-bold tracking-wide">Theme</span>
      </motion.button>
    </nav>
  )
}
