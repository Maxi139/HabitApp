import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/store/uiStore'
import { ChatMessage } from './ChatMessage'
import { streamAIResponse } from './aiClient'
import type { ChatMessage as ChatMsg } from '@/types'

export function AIChatDrawer() {
  const { setAiOpen } = useUIStore()
  const [messages, setMessages] = useState<ChatMsg[]>([
    { id: 'welcome', role: 'assistant', content: 'Hey! 👋 Ich bin dein persönlicher Habit-Coach. Ich kenne deine Gewohnheiten und Einträge. Wie kann ich dir helfen?' },
  ])
  const [input, setInput] = useState('')
  const [streaming, setStreaming] = useState(false)
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send() {
    const text = input.trim()
    if (!text || streaming) return
    setInput('')

    const userMsg: ChatMsg = { id: crypto.randomUUID(), role: 'user', content: text }
    const aiId = crypto.randomUUID()
    const aiMsg: ChatMsg = { id: aiId, role: 'assistant', content: '' }
    setMessages(m => [...m, userMsg, aiMsg])
    setStreaming(true)
    setStreamingId(aiId)

    const allMsgs = [...messages, userMsg]
    await streamAIResponse(
      allMsgs,
      (chunk) => {
        setMessages(m => m.map(msg =>
          msg.id === aiId ? { ...msg, content: msg.content + chunk } : msg
        ))
      },
      () => { setStreaming(false); setStreamingId(null) },
      (err) => {
        setMessages(m => m.map(msg =>
          msg.id === aiId ? { ...msg, content: `❌ ${err}` } : msg
        ))
        setStreaming(false)
        setStreamingId(null)
      },
    )
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="fixed inset-x-0 bottom-0 z-[60] max-h-[70dvh] flex flex-col bg-white dark:bg-clay-dark-surface rounded-t-clay-xl shadow-clay-float"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-clay-muted dark:border-clay-dark-muted">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <span className="font-display text-xl text-clay-ink dark:text-clay-dark-ink">KI Coach</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => setAiOpen(false)}
            className="w-8 h-8 rounded-full bg-clay-muted dark:bg-clay-dark-muted flex items-center justify-center font-bold text-clay-ink/60 cursor-pointer"
          >×</motion.button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3 min-h-0">
          {messages.map(msg => (
            <ChatMessage
              key={msg.id}
              msg={msg}
              isStreaming={streaming && msg.id === streamingId}
            />
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-clay-muted dark:border-clay-dark-muted flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
            placeholder="Frage mich was..."
            disabled={streaming}
            className="flex-1 bg-clay-muted dark:bg-clay-dark-muted rounded-clay px-4 py-2.5 text-sm font-semibold text-clay-ink dark:text-clay-dark-ink placeholder-clay-ink/40 dark:placeholder-clay-dark-ink/40 shadow-clay-well border-none"
          />
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={send}
            disabled={!input.trim() || streaming}
            className="w-10 h-10 rounded-clay bg-clay-lilac dark:bg-clay-dark-lilac shadow-clay flex items-center justify-center font-bold cursor-pointer disabled:opacity-50"
          >→</motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
