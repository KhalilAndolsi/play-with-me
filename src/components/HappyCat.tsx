import { useEffect } from 'react'
import { motion, useAnimationControls, useReducedMotion } from 'motion/react'
import { HeartIcon, SparkleIcon, StarIcon } from './Icons'

interface HappyCatProps {
  hopSignal?: number
}

const FLOATING_HEARTS = [
  { left: '6%', top: '44%', size: 20, color: '#ff7eb0', delay: 0, duration: 2.6 },
  { left: '86%', top: '36%', size: 24, color: '#ff9ac4', delay: 0.4, duration: 3.0 },
  { left: '15%', top: '12%', size: 15, color: '#ffbad6', delay: 0.9, duration: 2.8 },
  { left: '80%', top: '10%', size: 17, color: '#ffa6cd', delay: 1.3, duration: 3.2 },
  { left: '48%', top: '2%', size: 14, color: '#ff8db9', delay: 0.6, duration: 2.5 },
]

export function HappyCat({ hopSignal = 0 }: HappyCatProps) {
  const reduced = useReducedMotion()
  const hopControls = useAnimationControls()

  useEffect(() => {
    if (hopSignal === 0 || reduced) return
    hopControls.start({
      y: [0, -46, 0],
      rotate: [0, 8, -6, 0],
      transition: { duration: 0.65, ease: 'easeInOut' },
    })
  }, [hopSignal, hopControls, reduced])

  return (
    <div className="happy-cat-stage">
      {FLOATING_HEARTS.map((heart, index) => (
        <motion.span
          key={index}
          className="happy-cat-float"
          style={{ left: heart.left, top: heart.top, width: heart.size, height: heart.size, color: heart.color }}
          initial={{ opacity: 0, scale: 0.3, y: 12 }}
          animate={
            reduced
              ? { opacity: 0.85, scale: 1 }
              : { opacity: [0, 0.95, 0.85, 0], scale: [0.4, 1.15, 0.95, 0.6], y: [14, -16, -34, -46], rotate: [-12, 8, -6, 12] }
          }
          transition={
            reduced
              ? { duration: 0.4, delay: 0.2 }
              : {
                  duration: heart.duration,
                  delay: heart.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }
          }
          aria-hidden="true"
        >
          {index % 4 === 3 ? <SparkleIcon /> : <HeartIcon />}
        </motion.span>
      ))}

      <motion.div
        className="happy-cat-shadow"
        animate={reduced ? undefined : { scaleX: [1, 0.68, 1.08, 0.82, 1], opacity: [0.3, 0.16, 0.32, 0.22, 0.3] }}
        transition={{ duration: 1.25, times: [0, 0.35, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />

      <motion.div
        className="happy-cat-jump"
        animate={reduced ? undefined : { y: [0, -34, 0, -12, 0] }}
        transition={{ duration: 1.25, times: [0, 0.35, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div className="happy-cat-extra" animate={hopControls}>
          <motion.div
            className="happy-cat-squash"
            style={{ transformOrigin: '50% 88%' }}
            animate={
              reduced
                ? undefined
                : {
                    scaleX: [1, 0.88, 1.12, 0.95, 1],
                    scaleY: [1, 1.14, 0.86, 1.06, 1],
                    rotate: [-2, 4, -3, 2, -2],
                  }
            }
            transition={{ duration: 1.25, times: [0, 0.35, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg
              className="happy-cat-svg"
              viewBox="0 0 260 240"
              role="img"
              aria-label="A joyful pastel kitty jumping up and down with happiness"
            >
              <defs>
                <linearGradient id="happyBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fffdf9" />
                  <stop offset="100%" stopColor="#ffe4ee" />
                </linearGradient>
                <linearGradient id="happyEar" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffd7e8" />
                  <stop offset="100%" stopColor="#ffb0d0" />
                </linearGradient>
                <radialGradient id="happyBlush">
                  <stop offset="0%" stopColor="#ff7fb0" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#ff7fb0" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* tail */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: '10% 90%' }}
                animate={reduced ? undefined : { rotate: [-16, 18, -16] }}
                transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M184 184c30 0 48-20 40-42-5-14-19-17-26-8-6 8 1 16 9 12"
                  fill="none"
                  stroke="#ffd0e4"
                  strokeWidth="19"
                  strokeLinecap="round"
                />
                <path
                  d="M184 184c30 0 48-20 40-42-5-14-19-17-26-8-6 8 1 16 9 12"
                  fill="none"
                  stroke="#ffeaf3"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* body */}
              <path
                d="M130 124c-38 0-62 26-62 64 0 24 16 36 38 36h48c22 0 38-12 38-36 0-38-24-64-62-64Z"
                fill="url(#happyBody)"
                stroke="#f3d3e2"
                strokeWidth="2.5"
              />
              <ellipse cx="130" cy="184" rx="34" ry="30" fill="#fffaf5" opacity="0.9" />

              {/* feet kicked up slightly */}
              <ellipse cx="99" cy="214" rx="19" ry="12" transform="rotate(-12 99 214)" fill="#fff8f3" stroke="#f3d3e2" strokeWidth="2" />
              <ellipse cx="161" cy="214" rx="19" ry="12" transform="rotate(12 161 214)" fill="#fff8f3" stroke="#f3d3e2" strokeWidth="2" />

              {/* collar + heart tag */}
              <path d="M92 135c22 12 54 12 76 0" fill="none" stroke="#bda2ff" strokeWidth="9" strokeLinecap="round" />
              <circle cx="130" cy="145" r="10" fill="#ffe49f" stroke="#f3c86e" strokeWidth="1.5" />
              <path
                d="M130 150c-.5-.4-5.5-3.7-5.5-7 0-2 1.5-3.4 3.3-3.4 1.2 0 2 .6 2.2 1.5.2-.9 1-1.5 2.2-1.5 1.8 0 3.3 1.4 3.3 3.4 0 3.3-5 6.6-5.5 7Z"
                fill="#ff77a7"
              />

              {/* ears */}
              <path d="M70 78 60 29c-1-7 7-11 12-6l32 28Z" fill="url(#happyEar)" stroke="#f2c9dd" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M72 66 67 40l20 17Z" fill="#ffb3d0" opacity="0.85" />
              <path d="M190 78l10-49c1-7-7-11-12-6l-32 28Z" fill="url(#happyEar)" stroke="#f2c9dd" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M188 66l5-26-20 17Z" fill="#ffb3d0" opacity="0.85" />

              {/* head */}
              <path
                d="M130 42c-44 0-73 27-73 63 0 34 30 57 73 57s73-23 73-57c0-36-29-63-73-63Z"
                fill="url(#happyBody)"
                stroke="#f3d3e2"
                strokeWidth="2.5"
              />

              {/* bouncing tuft */}
              <motion.path
                d="M126 43c-5-12 4-19 12-15 6 3 5 10 1 14"
                fill="none"
                stroke="#f4cce0"
                strokeWidth="5"
                strokeLinecap="round"
                style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
                animate={reduced ? undefined : { rotate: [-14, 14, -14] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* extra rosy cheeks */}
              <ellipse cx="82" cy="110" rx="20" ry="12" fill="url(#happyBlush)" />
              <ellipse cx="178" cy="110" rx="20" ry="12" fill="url(#happyBlush)" />

              {/* whiskers */}
              <g stroke="#e9bfd3" strokeWidth="2" strokeLinecap="round">
                <path d="M66 106 48 100M67 115 48 118M194 106l18-6M193 115l19 3" />
              </g>

              {/* joyful squinting eyes ^ ^ */}
              <g fill="none" stroke="#523a5c" strokeWidth="4.5" strokeLinecap="round">
                <path d="M90 94q12-16 24 0" />
                <path d="M146 94q12-16 24 0" />
              </g>

              {/* nose */}
              <path
                d="M130 111c-.5-.4-4.2-3-4.2-5.2 0-1.5 1.1-2.6 2.5-2.6.9 0 1.5.5 1.7 1.2.2-.7.8-1.2 1.7-1.2 1.4 0 2.5 1.1 2.5 2.6 0 2.2-3.7 4.8-4.2 5.2Z"
                fill="#ff8ab4"
              />

              {/* open happy smile */}
              <path d="M116 116q14 22 28 0Z" fill="#7b4b70" />
              <path d="M123 127q7 6 14 0-2 6-7 6t-7-6Z" fill="#ff88b6" />

              {/* happy raised paws */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
                animate={reduced ? undefined : { rotate: [-10, 12, -10] }}
                transition={{ duration: 0.65, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse cx="73" cy="156" rx="15" ry="12" transform="rotate(-38 73 156)" fill="#fffaf6" stroke="#f3d3e2" strokeWidth="2" />
                <ellipse cx="187" cy="156" rx="15" ry="12" transform="rotate(38 187 156)" fill="#fffaf6" stroke="#f3d3e2" strokeWidth="2" />
              </motion.g>

              {/* little heart held in paws */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={reduced ? undefined : { scale: [1, 1.18, 1], rotate: [-6, 6, -6] }}
                transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M130 186c-1-.8-10-7-10-13 0-3.7 2.8-6.3 6-6.3 2.3 0 3.6 1.2 4 2.8.4-1.6 1.7-2.8 4-2.8 3.2 0 6 2.6 6 6.3 0 6-9 12.2-10 13Z"
                  fill="#ff70a8"
                  stroke="#f65b97"
                  strokeWidth="1.5"
                />
                <ellipse cx="125" cy="171" rx="2.2" ry="1.3" transform="rotate(-30 125 171)" fill="#ffffff" opacity="0.8" />
              </motion.g>

              {/* forehead sparkle */}
              <path
                d="M130 58c.5 3 2.5 5 5.5 5.5-3 .5-5 2.5-5.5 5.5-.5-3-2.5-5-5.5-5.5 3-.5 5-2.5 5.5-5.5Z"
                fill="#ffd486"
              />
            </svg>

            <StarIcon className="happy-cat-star happy-cat-star-left" />
            <SparkleIcon className="happy-cat-star happy-cat-star-right" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
