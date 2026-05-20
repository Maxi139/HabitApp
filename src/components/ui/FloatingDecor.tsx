import { motion } from 'framer-motion'

const blobs = [
  { color: '#B5ECD7', top: '8%',  left: '-4%', size: 90,  delay: 0,   dur: 4.5 },
  { color: '#FFB5C8', top: '15%', right: '-3%', size: 70, delay: 1.1, dur: 5.5 },
  { color: '#C8B5EC', top: '55%', left: '-5%', size: 60,  delay: 0.6, dur: 4.0 },
  { color: '#B5ECD7', top: '70%', right: '-4%', size: 80, delay: 1.8, dur: 6.0 },
  { color: '#FFB5C8', top: '40%', left: '50%',  size: 40, delay: 0.3, dur: 5.0 },
]

type Blob = { color: string; top?: string; left?: string; right?: string; size: number; delay: number; dur: number }

function Blob({ color, top, left, right, size, delay, dur }: Blob) {
  return (
    <motion.div
      className="fixed pointer-events-none select-none z-0 opacity-60"
      style={{ top, left, right }}
      animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
      transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <ellipse cx="50" cy="50" rx="42" ry="38" fill={color} />
        <ellipse cx="42" cy="38" rx="14" ry="10" fill="rgba(255,255,255,0.4)" />
      </svg>
    </motion.div>
  )
}

export function FloatingDecor() {
  return (
    <>
      {blobs.map((b, i) => <Blob key={i} {...b} />)}
    </>
  )
}
