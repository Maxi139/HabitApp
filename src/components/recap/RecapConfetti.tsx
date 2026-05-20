import { motion } from 'framer-motion'

const COLORS = ['#B5ECD7', '#FFB5C8', '#C8B5EC', '#FFF8F0', '#FFDE6B']

export function RecapConfetti() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    color: COLORS[i % COLORS.length],
    x: (Math.random() - 0.5) * 300,
    y: (Math.random() - 0.5) * 400,
    rotate: Math.random() * 720 - 360,
    size: 8 + Math.random() * 12,
  }))

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0, rotate: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, scale: 1, rotate: p.rotate }}
          transition={{ duration: 1.2, ease: 'easeOut', delay: Math.random() * 0.3 }}
          style={{ background: p.color, width: p.size, height: p.size, borderRadius: 4, position: 'absolute' }}
        />
      ))}
    </div>
  )
}
