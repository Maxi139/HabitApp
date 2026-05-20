import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type Props = HTMLMotionProps<'div'> & {
  color?: 'white' | 'mint' | 'pink' | 'lilac' | 'muted'
  noPad?: boolean
}

const colorMap: Record<string, string> = {
  white:  'bg-white dark:bg-clay-dark-surface',
  mint:   'bg-clay-mint dark:bg-clay-dark-mint',
  pink:   'bg-clay-pink dark:bg-clay-dark-pink',
  lilac:  'bg-clay-lilac dark:bg-clay-dark-lilac',
  muted:  'bg-clay-muted dark:bg-clay-dark-muted',
}

export function ClayCard({ color = 'white', noPad, className, children, ...props }: Props) {
  return (
    <motion.div
      className={cn(
        'rounded-clay shadow-clay',
        colorMap[color],
        !noPad && 'p-4',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
