import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import type { HabitTemplate } from '@/types'

type Props = {
  habits: HabitTemplate[]
  completionByHabit: Record<string, number>
  entryCount: number
}

export function CompletionBarChart({ habits, completionByHabit, entryCount }: Props) {
  const data = habits.map(h => ({
    name: `${h.emoji} ${h.name}`,
    count: completionByHabit[h.id] ?? 0,
    pct: entryCount > 0 ? Math.round(((completionByHabit[h.id] ?? 0) / entryCount) * 100) : 0,
  }))

  if (habits.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-clay-ink/40 dark:text-clay-dark-ink/40 font-semibold text-sm">
        Noch keine Habits
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(61,44,44,0.08)" />
        <XAxis dataKey="name" tick={{ fontSize: 10, fontFamily: 'Nunito', fontWeight: 600 }} />
        <YAxis unit="%" tick={{ fontSize: 10, fontFamily: 'Nunito', fontWeight: 600 }} />
        <Tooltip
          formatter={(v) => [`${v}%`, 'Abschlussrate']}
          contentStyle={{
            borderRadius: 16, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            fontFamily: 'Nunito', fontWeight: 700, fontSize: 13,
          }}
        />
        <Bar dataKey="pct" fill="#C8B5EC" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
