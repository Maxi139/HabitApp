import { ClayCard } from '@/components/ui/ClayCard'
import type { ComponentPropsWithoutRef } from 'react'

type Color = 'white' | 'mint' | 'pink' | 'lilac'

type Props = ComponentPropsWithoutRef<'div'> & {
  label: string
  value: string | number
  icon?: string
  color?: Color
  sub?: string
}

export function StatCard({ label, value, icon, color = 'white', sub }: Props) {
  return (
    <ClayCard color={color} className="flex flex-col gap-1 p-4">
      {icon && <span className="text-2xl">{icon}</span>}
      <span className="font-display text-3xl text-clay-ink dark:text-clay-dark-ink leading-none">
        {value}
      </span>
      <span className="font-bold text-sm text-clay-ink/60 dark:text-clay-dark-ink/60">{label}</span>
      {sub && <span className="text-xs text-clay-ink/40 dark:text-clay-dark-ink/40">{sub}</span>}
    </ClayCard>
  )
}
