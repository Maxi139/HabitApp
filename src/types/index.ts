export type HabitTemplate = {
  id: string
  name: string
  emoji: string
  points: number
  order: number
}

export type DailyEntry = {
  date: string        // YYYY-MM-DD
  memory: string
  habitsDone: string[]  // HabitTemplate ids
  totalPoints: number
}

export type MonthKey = string   // YYYY-MM
export type DateKey = string    // YYYY-MM-DD

export type Screen = 'today' | 'setup' | 'stats' | 'gallery'

export type Theme = 'light' | 'dark'

export type MonthlyStats = {
  monthKey: MonthKey
  totalPoints: number
  entryCount: number
  bestDay: DailyEntry | null
  worstDay: DailyEntry | null
  completionByHabit: Record<string, number>
  memories: DailyEntry[]
  streak: number
}

export type ChatRole = 'user' | 'assistant'

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
}

export type MonthChangeResult = {
  isNewMonth: boolean
  previousMonthKey: MonthKey | null
  shouldShowRecap: boolean
  shouldShowSetup: boolean
}

export type AppBackup = {
  version: number
  exportedAt: string
  habits: Record<MonthKey, HabitTemplate[]>
  entries: Record<MonthKey, DailyEntry[]>
  locks: Record<MonthKey, boolean>
}
