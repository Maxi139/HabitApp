import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export const ClayTextarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full rounded-clay-lg shadow-clay-well px-4 py-3',
        'bg-clay-muted dark:bg-clay-dark-muted',
        'text-clay-ink dark:text-clay-dark-ink',
        'placeholder-clay-ink/40 dark:placeholder-clay-dark-ink/40',
        'font-body text-base font-semibold leading-relaxed',
        'border-none focus:ring-2 focus:ring-clay-mint dark:focus:ring-clay-dark-mint',
        'transition-shadow',
        className,
      )}
      {...props}
    />
  )
)
ClayTextarea.displayName = 'ClayTextarea'
