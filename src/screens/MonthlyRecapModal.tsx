import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { useAppStore } from '@/store/appStore'
import { ClayButton } from '@/components/ui/ClayButton'
import { RecapConfetti } from '@/components/recap/RecapConfetti'
import { MemoryCard } from '@/components/gallery/MemoryCard'
import { buildMonthlyStats } from '@/lib/businessLogic'
import { formatMonthLabel } from '@/lib/date'

export function MonthlyRecapModal() {
  const { recapMonthKey, dismissRecap, setScreen } = useUIStore()
  const { loadMonth } = useAppStore()
  const [step, setStep] = useState(0)

  if (!recapMonthKey) return null
  const stats = buildMonthlyStats(recapMonthKey)
  const label = formatMonthLabel(recapMonthKey)

  function finish() {
    dismissRecap()
    setScreen('setup')
    loadMonth(new Date().toISOString().slice(0, 7))
  }

  const steps = [
    // Step 0 — overview
    <div key="overview" className="flex flex-col items-center gap-6 text-center">
      <RecapConfetti />
      <div className="text-6xl">🎉</div>
      <div>
        <h2 className="font-display text-4xl text-clay-ink dark:text-clay-dark-ink">{label}</h2>
        <p className="text-clay-ink/60 dark:text-clay-dark-ink/60 font-semibold mt-1">ist vorbei!</p>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="bg-clay-mint/40 dark:bg-clay-dark-mint/30 rounded-clay p-4">
          <p className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink">
            {stats.totalPoints >= 0 ? '+' : ''}{stats.totalPoints}
          </p>
          <p className="text-sm font-bold text-clay-ink/60">Gesamt-Punkte</p>
        </div>
        <div className="bg-clay-lilac/40 dark:bg-clay-dark-lilac/30 rounded-clay p-4">
          <p className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink">
            {stats.entryCount}
          </p>
          <p className="text-sm font-bold text-clay-ink/60">Einträge</p>
        </div>
      </div>
      {stats.bestDay && (
        <div className="bg-clay-pink/30 dark:bg-clay-dark-pink/20 rounded-clay p-4 w-full text-left">
          <p className="text-xs font-bold text-clay-ink/50 mb-1">🏆 Bester Tag</p>
          <p className="font-bold text-clay-ink dark:text-clay-dark-ink text-sm">
            {stats.bestDay.memory || `+${stats.bestDay.totalPoints} Punkte`}
          </p>
        </div>
      )}
    </div>,

    // Step 1 — memories
    <div key="memories" className="flex flex-col gap-4 w-full">
      <h2 className="font-display text-2xl text-clay-ink dark:text-clay-dark-ink text-center">
        Deine Erinnerungen 📖
      </h2>
      <div className="max-h-80 overflow-y-auto flex flex-col gap-2 pr-1">
        {stats.memories.length === 0 ? (
          <p className="text-center text-clay-ink/40 dark:text-clay-dark-ink/40 font-semibold py-8">
            Keine Erinnerungen diesen Monat
          </p>
        ) : (
          stats.memories.map((e, i) => <MemoryCard key={e.date} entry={e} index={i} />)
        )}
      </div>
    </div>,
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[80] bg-clay-ink/40 backdrop-blur-sm flex items-end justify-center p-4"
      onClick={e => e.target === e.currentTarget && finish()}
    >
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="bg-white dark:bg-clay-dark-surface rounded-clay-xl shadow-clay-float w-full max-w-lg p-6 flex flex-col gap-6 relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-3">
          {step < steps.length - 1 ? (
            <ClayButton variant="mint" size="lg" fullWidth onClick={() => setStep(s => s + 1)}>
              Weiter →
            </ClayButton>
          ) : (
            <ClayButton variant="mint" size="lg" fullWidth onClick={finish}>
              Neuen Monat starten 🚀
            </ClayButton>
          )}
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2">
          {steps.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === step ? 'bg-clay-mint w-4' : 'bg-clay-muted dark:bg-clay-dark-muted'}`} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
