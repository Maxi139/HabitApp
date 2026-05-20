import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

type Props = React.InputHTMLAttributes<HTMLInputElement>

export const ClayInput = forwardRef<HTMLInputElement, Props>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full rounded-clay shadow-clay-well px-4 py-2.5',
        'bg-clay-muted dark:bg-clay-dark-muted',
        'text-clay-ink dark:text-clay-dark-ink',
        'placeholder-clay-ink/40 dark:placeholder-clay-dark-ink/40',
        'font-body text-base font-semibold',
        'border-none focus:ring-2 focus:ring-clay-mint dark:focus:ring-clay-dark-mint',
        'transition-shadow',
        className,
      )}
      {...props}
    />
  )
)
ClayInput.displayName = 'ClayInput'
