import { AnimatePresence, motion } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { FloatingDecor } from '@/components/ui/FloatingDecor'
import { BottomNav } from './BottomNav'
import { TodayScreen } from '@/screens/TodayScreen'
import { MonthlySetupScreen } from '@/screens/MonthlySetupScreen'
import { StatsScreen } from '@/screens/StatsScreen'
import { MemoryGalleryScreen } from '@/screens/MemoryGalleryScreen'
import { MonthlyRecapModal } from '@/screens/MonthlyRecapModal'
import { AIChatButton } from '@/components/ai/AIChatButton'
import { AIChatDrawer } from '@/components/ai/AIChatDrawer'

function renderScreen(screen: string) {
  switch (screen) {
    case 'today':   return <TodayScreen />
    case 'setup':   return <MonthlySetupScreen />
    case 'stats':   return <StatsScreen />
    case 'gallery': return <MemoryGalleryScreen />
    default:        return <TodayScreen />
  }
}

export function AppShell() {
  const { activeScreen, recapVisible, aiOpen } = useUIStore()

  return (
    <div className="relative min-h-dvh bg-clay-cream dark:bg-clay-dark-bg overflow-hidden">
      <FloatingDecor />

      <main className="relative z-10 pb-24 pt-4 px-4 max-w-lg mx-auto min-h-dvh">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          >
            {renderScreen(activeScreen)}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
      <AIChatButton />
      {aiOpen && <AIChatDrawer />}
      {recapVisible && <MonthlyRecapModal />}
    </div>
  )
}
