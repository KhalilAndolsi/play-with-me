import type { RefObject } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { HeartIcon, SparkleIcon } from './Icons'
import { playSound } from '../utils/sound'

interface YesButtonProps {
  onClick: () => void
  buttonRef: RefObject<HTMLButtonElement | null>
}

export function YesButton({ onClick, buttonRef }: YesButtonProps) {
  const reduced = useReducedMotion()

  const handleClick = () => {
    playSound('click', { volume: 0.6 })
    onClick()
  }

  return (
    <motion.div
      className="yes-slot"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 34, scale: 0.65, rotate: -8 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      transition={
        reduced
          ? { duration: 0.3, delay: 0.45 }
          : { type: 'spring', stiffness: 260, damping: 15, mass: 0.85, delay: 1.12 }
      }
    >
      <motion.button
        ref={buttonRef}
        type="button"
        className="yes-button"
        onClick={handleClick}
        whileHover={reduced ? undefined : { scale: 1.07, y: -3, rotate: -1.5 }}
        whileTap={reduced ? undefined : { scale: 0.93, y: 2 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        aria-label="Yes, let's play!"
      >
        <span className="yes-shimmer" aria-hidden="true" />
        <SparkleIcon className="yes-sparkle yes-sparkle-left" />
        <span className="yes-label">Yes!</span>
        <HeartIcon className="yes-heart" />
        <SparkleIcon className="yes-sparkle yes-sparkle-right" />
      </motion.button>
    </motion.div>
  )
}
