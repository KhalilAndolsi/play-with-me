import { motion, useReducedMotion } from 'motion/react'
import { HeartIcon, SparkleIcon, StarIcon } from './Icons'

type DecorationKind = 'heart' | 'star' | 'sparkle'

interface Decoration {
  kind: DecorationKind
  left: string
  top: string
  size: number
  color: string
  duration: number
  delay: number
  drift: number
}

const DECORATIONS: Decoration[] = [
  { kind: 'sparkle', left: '7%', top: '15%', size: 22, color: '#f7b6d4', duration: 7.2, delay: 0, drift: -10 },
  { kind: 'heart', left: '15%', top: '31%', size: 18, color: '#ff9cbe', duration: 8.4, delay: 1.1, drift: 12 },
  { kind: 'star', left: '9%', top: '72%', size: 24, color: '#ffd88a', duration: 9.1, delay: 0.6, drift: -8 },
  { kind: 'sparkle', left: '23%', top: '86%', size: 16, color: '#c5a9ff', duration: 6.8, delay: 2.2, drift: 9 },
  { kind: 'heart', left: '28%', top: '11%', size: 15, color: '#ffb6cf', duration: 7.9, delay: 0.4, drift: -12 },
  { kind: 'star', left: '41%', top: '6%', size: 18, color: '#ffd279', duration: 8.6, delay: 1.7, drift: 8 },
  { kind: 'sparkle', left: '55%', top: '9%', size: 14, color: '#b99cff', duration: 7.4, delay: 2.6, drift: -9 },
  { kind: 'heart', left: '76%', top: '12%', size: 20, color: '#ff94bb', duration: 8.8, delay: 0.9, drift: 11 },
  { kind: 'star', left: '88%', top: '21%', size: 26, color: '#ffd88a', duration: 9.4, delay: 1.4, drift: -10 },
  { kind: 'sparkle', left: '92%', top: '46%', size: 18, color: '#c8adff', duration: 7.1, delay: 0.3, drift: 10 },
  { kind: 'heart', left: '85%', top: '69%', size: 16, color: '#ffa8c8', duration: 8.1, delay: 2.0, drift: -11 },
  { kind: 'star', left: '73%', top: '86%', size: 20, color: '#ffda92', duration: 9.7, delay: 0.7, drift: 9 },
  { kind: 'sparkle', left: '62%', top: '91%', size: 15, color: '#f3a7d2', duration: 6.9, delay: 1.9, drift: -8 },
  { kind: 'heart', left: '38%', top: '93%', size: 14, color: '#ffb2ce', duration: 8.3, delay: 1.2, drift: 10 },
  { kind: 'sparkle', left: '4%', top: '48%', size: 13, color: '#c6acff', duration: 7.6, delay: 2.4, drift: -7 },
  { kind: 'star', left: '96%', top: '84%', size: 15, color: '#ffd88a', duration: 8.2, delay: 0.5, drift: 8 },
]

function DecorationGlyph({ kind }: { kind: DecorationKind }) {
  if (kind === 'heart') return <HeartIcon />
  if (kind === 'star') return <StarIcon />
  return <SparkleIcon />
}

export function FloatingDecorations() {
  const reduced = useReducedMotion()

  return (
    <div className="decorations" aria-hidden="true">
      <motion.div
        className="blob blob-pink"
        animate={reduced ? undefined : { x: [0, 26, -14, 0], y: [0, -18, 12, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-lavender"
        animate={reduced ? undefined : { x: [0, -22, 18, 0], y: [0, 16, -12, 0] }}
        transition={{ duration: 23, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob blob-butter"
        animate={reduced ? undefined : { x: [0, 18, -20, 0], y: [0, -10, 14, 0] }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="decorations-dots" />

      {DECORATIONS.map((item, index) => (
        <motion.span
          key={index}
          className="decoration-item"
          style={{
            left: item.left,
            top: item.top,
            width: item.size,
            height: item.size,
            color: item.color,
          }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            reduced
              ? { opacity: 0.75, scale: 1 }
              : {
                  opacity: [0, 0.85, 0.7, 0.85],
                  scale: [0.4, 1, 0.94, 1],
                  y: [10, -item.drift, 6, 10],
                  x: [0, item.drift * 0.5, -item.drift * 0.3, 0],
                  rotate: [-12, 10, -6, -12],
                }
          }
          transition={
            reduced
              ? { duration: 0.6, delay: index * 0.04 }
              : {
                  opacity: { duration: 1.2, delay: 0.3 + item.delay },
                  scale: { duration: 1.1, delay: 0.3 + item.delay, ease: 'backOut' },
                  y: {
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  x: {
                    duration: item.duration * 1.15,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: item.duration * 1.3,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }
          }
        >
          <DecorationGlyph kind={item.kind} />
        </motion.span>
      ))}

      <motion.div
        className="cloud cloud-left"
        animate={reduced ? undefined : { x: [0, 14, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="cloud cloud-right"
        animate={reduced ? undefined : { x: [0, -16, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
