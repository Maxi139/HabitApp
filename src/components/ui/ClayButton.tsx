import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'mint' | 'pink' | 'lilac' | 'ink' | 'muted' | 'ghost'

const variants: Record<Variant, string> = {
  mint:  'bg-clay-mint text-clay-ink dark:bg-clay-dark-mint shadow-clay',
  pink:  'bg-clay-pink text-clay-ink dark:bg-clay-dark-pink shadow-clay',
  lilac: 'bg-clay-lilac text-clay-ink dark:bg-clay-dark-lilac shadow-clay',
  ink:   'bg-clay-ink text-clay-cream dark:bg-clay-dark-ink shadow-clay',
  muted: 'bg-clay-muted text-clay-ink dark:bg-clay-dark-muted shadow-clay',
  ghost: 'bg-transparent text-clay-ink border-2 border-clay-muted dark:border-clay-dark-muted',
}

type Props = HTMLMotionProps<'button'> & {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-6 py-3.5 text-lg',
}

export function ClayButton({
  variant = 'mint', size = 'md', fullWidth, className, children, ...props
}: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.93, y: 2 }}
      whileHover={{ scale: 1.03, y: -1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={cn(
        'rounded-clay font-bold cursor-pointer select-none',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
