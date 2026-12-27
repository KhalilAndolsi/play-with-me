import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { HappyCat } from './HappyCat'
import { ParticleEffects } from './ParticleEffects'
import { HeartIcon, SparkleIcon, StarIcon } from './Icons'
import { playSound } from '../utils/sound'

interface CelebrationScreenProps {
  gameName: string
  muted: boolean
}

const YAY_WORDS = ['YAAAY!', 'You', 'said', 'YES!', '💖']

export function CelebrationScreen({ gameName, muted }: CelebrationScreenProps) {
  const reduced = useReducedMotion()
  const [burstSignal, setBurstSignal] = useState(0)
  const [hopSignal, setHopSignal] = useState(0)
  const wasMutedRef = useRef(muted)

  // Victory chime, then the cheerful "Happy! Happy!" clip with the cat's hops.
  useEffect(() => {
    const chime = window.setTimeout(() => playSound('celebrate', { volume: 0.42 }), 110)
    const voice = window.setTimeout(
      () => playSound('happyVoice', { rate: 1.08, volume: 0.95 }),
      430,
    )
    return () => {
      window.clearTimeout(chime)
      window.clearTimeout(voice)
    }
  }, [])

  useEffect(() => {
    if (wasMutedRef.current && !muted) {
      playSound('happyVoice', { rate: 1.08, volume: 0.95 })
    }
    wasMutedRef.current = muted
  }, [muted])

  const wordReveal = (index: number, baseDelay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.65, rotate: index % 2 ? 6 : -6 },
    animate: { opacity: 1, y: 0, scale: 1, rotate: 0 },
    transition: reduced
      ? { duration: 0.3, delay: baseDelay + index * 0.03 }
      : {
          type: 'spring' as const,
          stiffness: 300,
          damping: 15,
          mass: 0.8,
          delay: baseDelay + index * 0.085,
        },
  })

  const handleExtraMagic = () => {
    setBurstSignal((n) => n + 1)
    setHopSignal((n) => n + 1)
  }

  return (
    <motion.main
      className="celebration-screen"
      initial={{ opacity: 0, scale: reduced ? 1 : 1.08 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: reduced ? 0.25 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleExtraMagic}
    >
      <motion.div
        className="celebration-flash"
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        aria-hidden="true"
      />

      <motion.div
        className="celebration-deco celebration-deco-a"
        initial={{ opacity: 0, scale: 0 }}
        animate={reduced ? { opacity: 0.7, scale: 1 } : { opacity: 0.75, scale: 1, rotate: [0, 12, 0], y: [0, -10, 0] }}
        transition={{ duration: 0.6, delay: 0.25 }}
        aria-hidden="true"
      >
        <HeartIcon />
      </motion.div>
      <motion.div
        className="celebration-deco celebration-deco-b"
        initial={{ opacity: 0, scale: 0 }}
        animate={reduced ? { opacity: 0.7, scale: 1 } : { opacity: 0.8, scale: 1, rotate: [0, -18, 0], y: [0, 12, 0] }}
        transition={{ duration: 0.6, delay: 0.35 }}
        aria-hidden="true"
      >
        <StarIcon />
      </motion.div>
      <motion.div
        className="celebration-deco celebration-deco-c"
        initial={{ opacity: 0, scale: 0 }}
        animate={reduced ? { opacity: 0.7, scale: 1 } : { opacity: 0.75, scale: 1, rotate: [0, 15, 0], y: [0, -8, 0] }}
        transition={{ duration: 0.6, delay: 0.45 }}
        aria-hidden="true"
      >
        <SparkleIcon />
      </motion.div>

      <ParticleEffects burstSignal={burstSignal} />

      <div className="celebration-content">
        <motion.p
          className="celebration-badge"
          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.1 }}
        >
          <SparkleIcon /> best news ever <SparkleIcon />
        </motion.p>

        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.15 }}
        >
          <HappyCat hopSignal={hopSignal} />
        </motion.div>

        <h2 className="celebration-title" aria-label="YAAAY! You said YES! 💖">
          <span aria-hidden="true">
            {YAY_WORDS.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                className={`celebration-word${word === 'YAAAY!' ? ' celebration-word-yay' : ''}`}
                {...wordReveal(index, 0.42)}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h2>

        <p className="celebration-subtitle" aria-label={`Let's play ${gameName}! 🎮`}>
          <span aria-hidden="true">
            <motion.span className="subtitle-piece" {...wordReveal(0, 0.92)}>
              Let&apos;s play
            </motion.span>{' '}
            <motion.span className="subtitle-game" {...wordReveal(1, 1.0)}>
              {gameName}
            </motion.span>{' '}
            <motion.span className="subtitle-piece" {...wordReveal(2, 1.08)}>
              🎮
            </motion.span>
          </span>
        </p>

        <motion.p
          className="celebration-hint"
          initial={{ opacity: 0, y: 10 }}
          animate={reduced ? { opacity: 0.7 } : { opacity: [0, 0.75, 0.55, 0.75], y: 0 }}
          transition={{ duration: 1.8, delay: 1.45 }}
        >
          tap anywhere for extra confetti ✨
        </motion.p>
      </div>
    </motion.main>
  )
}
