import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ChatMessage as ChatMsg } from '@/types'

type Props = { msg: ChatMsg; isStreaming?: boolean }

export function ChatMessage({ msg, isStreaming }: Props) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
    >
      <div className={cn(
        'max-w-[80%] rounded-clay-lg px-4 py-2.5 shadow-clay text-sm font-semibold leading-relaxed',
        isUser
          ? 'bg-clay-mint dark:bg-clay-dark-mint text-clay-ink'
          : 'bg-clay-lilac dark:bg-clay-dark-lilac text-clay-ink',
      )}>
        {msg.content}
        {isStreaming && (
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block ml-0.5"
          >▋</motion.span>
        )}
      </div>
    </motion.div>
  )
}
