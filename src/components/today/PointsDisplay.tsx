import { useEffect, useRef, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

type Props = { points: number }

export function PointsDisplay({ points }: Props) {
  const spring = useSpring(points, { stiffness: 120, damping: 20 })
  const display = useTransform(spring, v => Math.round(v))
  const [displayNum, setDisplayNum] = useState(points)
  const prevRef = useRef(points)

  useEffect(() => {
    spring.set(points)
    prevRef.current = points
    const unsub = display.on('change', v => setDisplayNum(v))
    return unsub
  }, [points, spring, display])

  const isPositive = points >= 0
  const bgColor = isPositive
    ? 'bg-clay-mint dark:bg-clay-dark-mint'
    : 'bg-clay-pink dark:bg-clay-dark-pink'

  return (
    <motion.div
      key={points}
      animate={{ scale: [1, 1.12, 1] }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`${bgColor} rounded-clay-xl shadow-clay inline-flex items-center gap-1.5 px-6 py-3`}
    >
      <span className="font-display text-3xl text-clay-ink leading-none">
        {isPositive ? '+' : ''}{displayNum}
      </span>
      <span className="text-xl">⭐</span>
    </motion.div>
  )
}
