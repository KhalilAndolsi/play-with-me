import type { RefObject } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SoundOffIcon, SoundOnIcon } from './Icons'

interface SoundToggleProps {
  muted: boolean
  onToggle: () => void
  containerRef: RefObject<HTMLDivElement | null>
}

export function SoundToggle({ muted, onToggle, containerRef }: SoundToggleProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      ref={containerRef}
      className="sound-toggle-wrap"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.2 }}
    >
      <motion.button
        type="button"
        className="sound-toggle"
        onClick={onToggle}
        aria-label={muted ? 'Unmute sound' : 'Mute sound'}
        aria-pressed={muted}
        title={muted ? 'Unmute sound' : 'Mute sound'}
        whileHover={reduced ? undefined : { scale: 1.1, rotate: -5 }}
        whileTap={reduced ? undefined : { scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 420, damping: 16 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={muted ? 'off' : 'on'}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: -35 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4, rotate: 35 }}
            transition={{ duration: 0.18 }}
          >
            {muted ? <SoundOffIcon /> : <SoundOnIcon />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.div>
  )
}
