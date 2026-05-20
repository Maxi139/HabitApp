import { format, subDays, parseISO, isToday, isYesterday } from 'date-fns'
import { de } from 'date-fns/locale'

export function todayKey(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

export function monthKey(date?: Date): string {
  return format(date ?? new Date(), 'yyyy-MM')
}

export function previousMonthKey(mk: string): string {
  const [y, m] = mk.split('-').map(Number)
  const d = new Date(y, m - 1 - 1, 1)
  return format(d, 'yyyy-MM')
}

export function nextMonthKey(mk: string): string {
  const [y, m] = mk.split('-').map(Number)
  const d = new Date(y, m - 1 + 1, 1)
  return format(d, 'yyyy-MM')
}

export function prevDayKey(dateKey: string): string {
  return format(subDays(parseISO(dateKey), 1), 'yyyy-MM-dd')
}

export function formatDisplayDate(dateKey: string): string {
  const d = parseISO(dateKey)
  if (isToday(d)) return 'Heute'
  if (isYesterday(d)) return 'Gestern'
  return format(d, 'dd. MMMM yyyy', { locale: de })
}

export function formatMonthLabel(mk: string): string {
  const [y, m] = mk.split('-').map(Number)
  return format(new Date(y, m - 1, 1), 'MMMM yyyy', { locale: de })
}

export function formatShortDate(dateKey: string): string {
  return format(parseISO(dateKey), 'dd.MM.', { locale: de })
}
