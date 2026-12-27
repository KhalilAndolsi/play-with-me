import { motion, useReducedMotion } from 'motion/react'
import { HeartIcon } from './Icons'

export function CuteCharacter() {
  const reduced = useReducedMotion()

  return (
    <div className="character-stage">
      <motion.div
        className="character-glow"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.25, ease: 'easeOut' }}
        aria-hidden="true"
      />

      <motion.div
        className="character-entrance"
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.55, rotate: -10 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 210, damping: 14, mass: 0.9, delay: 0.28 }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -8, 0], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="character-hitbox"
            tabIndex={-1}
            whileHover={reduced ? undefined : { scale: 1.05, rotate: 2 }}
            whileTap={reduced ? undefined : { scale: 0.94, rotate: -3 }}
            transition={{ type: 'spring', stiffness: 380, damping: 16 }}
          >
            <svg
              className="character-svg"
              viewBox="0 0 260 240"
              role="img"
              aria-label="A cute pastel kitty holding a game controller and hoping you'll play"
            >
              <defs>
                <linearGradient id="kittyBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fffdf9" />
                  <stop offset="100%" stopColor="#ffe7ef" />
                </linearGradient>
                <linearGradient id="kittyEar" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ffd7e8" />
                  <stop offset="100%" stopColor="#ffb7d5" />
                </linearGradient>
                <linearGradient id="controllerGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d3c2ff" />
                  <stop offset="100%" stopColor="#b394ff" />
                </linearGradient>
                <radialGradient id="blushGrad">
                  <stop offset="0%" stopColor="#ff8fb8" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#ff8fb8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* soft ground shadow */}
              <ellipse cx="130" cy="226" rx="60" ry="10" fill="#d9b7d6" opacity="0.28" />

              {/* wagging tail */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: '10% 90%' }}
                animate={reduced ? undefined : { rotate: [-8, 12, -8] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path
                  d="M184 186c30 2 44-16 38-36-4-13-17-17-24-9-6 7 0 16 8 13"
                  fill="none"
                  stroke="#ffd2e6"
                  strokeWidth="19"
                  strokeLinecap="round"
                />
                <path
                  d="M184 186c30 2 44-16 38-36-4-13-17-17-24-9-6 7 0 16 8 13"
                  fill="none"
                  stroke="#ffeaf3"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* body */}
              <path
                d="M130 124c-38 0-62 26-62 64 0 24 16 36 38 36h48c22 0 38-12 38-36 0-38-24-64-62-64Z"
                fill="url(#kittyBody)"
                stroke="#f3d3e2"
                strokeWidth="2.5"
              />
              <ellipse cx="130" cy="184" rx="34" ry="30" fill="#fffaf5" opacity="0.9" />

              {/* little feet */}
              <ellipse cx="100" cy="216" rx="19" ry="12" fill="#fff8f3" stroke="#f3d3e2" strokeWidth="2" />
              <ellipse cx="160" cy="216" rx="19" ry="12" fill="#fff8f3" stroke="#f3d3e2" strokeWidth="2" />
              <path d="M95 216v4m10-4v4m50-4v4m10-4v4" stroke="#f0c4d7" strokeWidth="2" strokeLinecap="round" />

              {/* collar & heart tag */}
              <path
                d="M92 135c22 12 54 12 76 0"
                fill="none"
                stroke="#bda2ff"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <circle cx="130" cy="145" r="10" fill="#ffe49f" stroke="#f3c86e" strokeWidth="1.5" />
              <path
                d="M130 150c-.5-.4-5.5-3.7-5.5-7 0-2 1.5-3.4 3.3-3.4 1.2 0 2 .6 2.2 1.5.2-.9 1-1.5 2.2-1.5 1.8 0 3.3 1.4 3.3 3.4 0 3.3-5 6.6-5.5 7Z"
                fill="#ff77a7"
              />

              {/* ears */}
              <path
                d="M70 78 60 29c-1-7 7-11 12-6l32 28Z"
                fill="url(#kittyEar)"
                stroke="#f2c9dd"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M72 66 67 40l20 17Z" fill="#ffb3d0" opacity="0.85" />
              <path
                d="M190 78l10-49c1-7-7-11-12-6l-32 28Z"
                fill="url(#kittyEar)"
                stroke="#f2c9dd"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M188 66l5-26-20 17Z" fill="#ffb3d0" opacity="0.85" />

              {/* head */}
              <path
                d="M130 42c-44 0-73 27-73 63 0 34 30 57 73 57s73-23 73-57c0-36-29-63-73-63Z"
                fill="url(#kittyBody)"
                stroke="#f3d3e2"
                strokeWidth="2.5"
              />

              {/* tuft / ahoge */}
              <motion.path
                d="M126 43c-5-12 4-19 12-15 6 3 5 10 1 14"
                fill="none"
                stroke="#f4cce0"
                strokeWidth="5"
                strokeLinecap="round"
                style={{ transformBox: 'fill-box', transformOrigin: 'bottom center' }}
                animate={reduced ? undefined : { rotate: [-8, 8, -8] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* blush */}
              <ellipse cx="82" cy="109" rx="18" ry="11" fill="url(#blushGrad)" />
              <ellipse cx="178" cy="109" rx="18" ry="11" fill="url(#blushGrad)" />

              {/* whiskers */}
              <g stroke="#e9bfd3" strokeWidth="2" strokeLinecap="round">
                <path d="M66 106 48 101M67 114 49 116M194 106l18-5M193 114l18 2" />
              </g>

              {/* eyes (with blink) */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={reduced ? undefined : { scaleY: [1, 1, 1, 0.08, 1, 1] }}
                transition={{ duration: 4.6, times: [0, 0.82, 0.87, 0.9, 0.94, 1], repeat: Infinity }}
              >
                <ellipse cx="102" cy="92" rx="13" ry="16" fill="#523a5c" />
                <ellipse cx="158" cy="92" rx="13" ry="16" fill="#523a5c" />
                <circle cx="97" cy="86" r="4.5" fill="#ffffff" />
                <circle cx="153" cy="86" r="4.5" fill="#ffffff" />
                <circle cx="107" cy="98" r="2.4" fill="#ffffff" opacity="0.85" />
                <circle cx="163" cy="98" r="2.4" fill="#ffffff" opacity="0.85" />
              </motion.g>

              {/* sparkly eye stars */}
              <g fill="#ffe6f3" opacity="0.9">
                <circle cx="107" cy="85" r="1.6" />
                <circle cx="163" cy="85" r="1.6" />
              </g>

              {/* nose + hopeful mouth */}
              <path
                d="M130 113c-.5-.4-4.2-3-4.2-5.2 0-1.5 1.1-2.6 2.5-2.6.9 0 1.5.5 1.7 1.2.2-.7.8-1.2 1.7-1.2 1.4 0 2.5 1.1 2.5 2.6 0 2.2-3.7 4.8-4.2 5.2Z"
                fill="#ff8ab4"
              />
              <path
                d="M130 114v4m-8 2c2.5 4 5.5 4 8 0 2.5 4 5.5 4 8 0"
                fill="none"
                stroke="#8b6280"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* arms */}
              <ellipse cx="84" cy="171" rx="16" ry="13" transform="rotate(-24 84 171)" fill="#fffaf6" stroke="#f3d3e2" strokeWidth="2" />
              <ellipse cx="176" cy="171" rx="16" ry="13" transform="rotate(24 176 171)" fill="#fffaf6" stroke="#f3d3e2" strokeWidth="2" />

              {/* game controller */}
              <motion.g
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                animate={reduced ? undefined : { rotate: [-3, 3, -3], y: [0, -2, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect x="94" y="158" width="72" height="38" rx="17" fill="url(#controllerGrad)" stroke="#9d7ce8" strokeWidth="2.5" />
                <path d="M108 176h12m-6-6v12" stroke="#fffaf4" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="148" cy="172" r="3.6" fill="#ff7cb0" />
                <circle cx="156" cy="180" r="3.6" fill="#ffe49f" />
                <circle cx="140" cy="180" r="3.6" fill="#bcefe2" />
                <rect x="121" y="166" width="16" height="4" rx="2" fill="#ffffff" opacity="0.55" />
              </motion.g>

              {/* paws over controller */}
              <ellipse cx="98" cy="180" rx="11" ry="9" fill="#fffdf9" stroke="#f3d3e2" strokeWidth="2" />
              <ellipse cx="162" cy="180" rx="11" ry="9" fill="#fffdf9" stroke="#f3d3e2" strokeWidth="2" />

              {/* tiny forehead sparkle */}
              <path
                d="M130 60c.5 3 2.5 5 5.5 5.5-3 .5-5 2.5-5.5 5.5-.5-3-2.5-5-5.5-5.5 3-.5 5-2.5 5.5-5.5Z"
                fill="#ffd486"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* little pleading sticker */}
      <motion.div
        className="character-sticker"
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.3, rotate: -25, y: 12 }}
        animate={{ opacity: 1, scale: 1, rotate: -9, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 15, delay: 0.95 }}
        aria-hidden="true"
      >
        <HeartIcon className="sticker-heart" />
        <span>pretty please?</span>
      </motion.div>
    </div>
  )
}
