import type { ChatMessage } from '@/types'
import { monthKey, formatMonthLabel } from '@/lib/date'
import * as storage from '@/lib/storage'
import { buildMonthlyStats, calculateStreak } from '@/lib/businessLogic'

function buildSystemPrompt(): string {
  const mk = monthKey()
  const habits = storage.getHabits(mk)
  const stats = buildMonthlyStats(mk)
  const allMonths = storage.getAllMonthKeys()
  const allEntries = allMonths.flatMap(m => storage.getEntries(m))
  const streak = calculateStreak(allEntries)

  const habitList = habits.length > 0
    ? habits.map(h => `${h.emoji} ${h.name}: ${h.points > 0 ? '+' : ''}${h.points} Punkte`).join('\n')
    : 'Noch keine Habits konfiguriert'

  const last30 = stats.memories.slice(0, 30)
  const entriesList = last30.length > 0
    ? last30.map(e => `${e.date}: ${e.totalPoints > 0 ? '+' : ''}${e.totalPoints}P | "${e.memory || 'keine Erinnerung'}"`).join('\n')
    : 'Noch keine Einträge'

  return `Du bist ein persönlicher Habit-Coach für ein Tagebuch-App. Antworte auf Deutsch, kurz und motivierend. Erkenne Muster und gib konkrete Tipps. Benutze manchmal Emojis.

MONAT: ${formatMonthLabel(mk)}
STREAK: ${streak} Tage 🔥
MONATS-PUNKTE: ${stats.totalPoints > 0 ? '+' : ''}${stats.totalPoints}
EINTRÄGE DIESEN MONAT: ${stats.entryCount}

AKTUELLE HABITS:
${habitList}

LETZTE EINTRÄGE:
${entriesList}`
}

export async function streamAIResponse(
  messages: ChatMessage[],
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (err: string) => void,
): Promise<void> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY
  if (!apiKey) {
    onError('Kein OpenRouter API Key. Trage VITE_OPENROUTER_API_KEY in .env ein.')
    return
  }

  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.href,
        'X-Title': 'Tagebuch Habit App',
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-v4-flash',
        messages: [
          { role: 'system', content: buildSystemPrompt() },
          ...messages.map(m => ({ role: m.role, content: m.content })),
        ],
        stream: true,
        max_tokens: 400,
      }),
    })

    if (!res.ok) {
      const errText = await res.text()
      onError(`API Fehler ${res.status}: ${errText}`)
      return
    }

    const reader = res.body?.getReader()
    if (!reader) { onError('Kein Response Body'); return }

    const decoder = new TextDecoder()
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      const chunk = decoder.decode(value, { stream: true })
      const lines = chunk.split('\n').filter(l => l.startsWith('data: '))
      for (const line of lines) {
        const data = line.slice(6).trim()
        if (data === '[DONE]') { onDone(); return }
        try {
          const json = JSON.parse(data)
          const text = json.choices?.[0]?.delta?.content ?? ''
          if (text) onChunk(text)
        } catch { /* skip malformed */ }
      }
    }
    onDone()
  } catch (err) {
    onError(`Verbindungsfehler: ${err instanceof Error ? err.message : String(err)}`)
  }
}
