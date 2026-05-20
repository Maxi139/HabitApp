import { motion } from 'framer-motion'
import type { HabitTemplate } from '@/types'

const SUGGESTIONS: Omit<HabitTemplate, 'id' | 'order'>[] = [
  { emoji: '🏃', name: 'Joggen',          points: 3  },
  { emoji: '🏋️', name: 'Sport',           points: 3  },
  { emoji: '💧', name: 'Wasser trinken',  points: 1  },
  { emoji: '📚', name: 'Lesen',           points: 2  },
  { emoji: '🧘', name: 'Meditation',      points: 2  },
  { emoji: '🛌', name: 'Früh schlafen',   points: 1  },
  { emoji: '☕', name: 'Koffein',         points: -2 },
  { emoji: '🍷', name: 'Alkohol',         points: -2 },
  { emoji: '🍔', name: 'Fastfood',        points: -1 },
  { emoji: '🚶', name: 'Spaziergang',     points: 1  },
  { emoji: '🥗', name: 'Gesund essen',    points: 2  },
  { emoji: '📺', name: 'Zu viel TV',      points: -1 },
]

type Props = { onAdd: (s: Omit<HabitTemplate, 'id' | 'order'>) => void }

export function HabitSuggestions({ onAdd }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-bold text-clay-ink/60 dark:text-clay-dark-ink/60">Vorschläge</p>
      <div className="flex flex-wrap gap-2">
        {SUGGESTIONS.map((s, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.88 }}
            onClick={() => onAdd(s)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-clay-dark-surface shadow-clay text-sm font-bold text-clay-ink dark:text-clay-dark-ink cursor-pointer"
            type="button"
          >
            <span>{s.emoji}</span>
            <span>{s.name}</span>
            <span className={`text-xs ${s.points >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
              {s.points >= 0 ? '+' : ''}{s.points}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
