import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine,
} from 'recharts'
import type { DailyEntry } from '@/types'
import { formatShortDate } from '@/lib/date'

type Props = { entries: DailyEntry[] }

export function DailyPointsChart({ entries }: Props) {
  const data = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(e => ({ date: formatShortDate(e.date), points: e.totalPoints }))

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-clay-ink/40 dark:text-clay-dark-ink/40 font-semibold text-sm">
        Noch keine Daten
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={180}>
      <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(61,44,44,0.08)" />
        <XAxis dataKey="date" tick={{ fontSize: 11, fontFamily: 'Nunito', fontWeight: 600 }} />
        <YAxis tick={{ fontSize: 11, fontFamily: 'Nunito', fontWeight: 600 }} />
        <ReferenceLine y={0} stroke="rgba(61,44,44,0.2)" />
        <Tooltip
          contentStyle={{
            borderRadius: 16, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
            fontFamily: 'Nunito', fontWeight: 700, fontSize: 13,
          }}
        />
        <Line
          type="monotone"
          dataKey="points"
          stroke="#B5ECD7"
          strokeWidth={3}
          dot={{ fill: '#B5ECD7', r: 5, strokeWidth: 0 }}
          activeDot={{ r: 7, fill: '#C8B5EC' }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
