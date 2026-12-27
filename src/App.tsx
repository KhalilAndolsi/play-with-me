import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { FloatingDecorations } from './components/FloatingDecorations'
import { CuteCharacter } from './components/CuteCharacter'
import { GameQuestion } from './components/GameQuestion'
import { YesButton } from './components/YesButton'
import { EscapeButton } from './components/EscapeButton'
import { CelebrationScreen } from './components/CelebrationScreen'
import { SoundToggle } from './components/SoundToggle'
import { HeartIcon, SparkleIcon } from './components/Icons'
import { getGameName } from './utils/gameName'
import { installAudioUnlock, playSound, preloadSounds, setSoundMuted } from './utils/sound'
import './App.css'

export default function App() {
  const gameName = useMemo(() => getGameName(), [])
  const [celebrating, setCelebrating] = useState(false)
  const [muted, setMuted] = useState(false)
  const reduced = useReducedMotion()

  const yesButtonRef = useRef<HTMLButtonElement>(null)
  const soundToggleRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = `Play with me ${gameName}?`
    preloadSounds()
    return installAudioUnlock()
  }, [gameName])

  const handleToggleSound = () => {
    const next = !muted
    setSoundMuted(next)
    setMuted(next)
    if (!next) playSound('click', { volume: 0.35 })
  }

  return (
    <div className="app-shell">
      <FloatingDecorations />

      <SoundToggle
        muted={muted}
        onToggle={handleToggleSound}
        containerRef={soundToggleRef}
      />

      <AnimatePresence mode="wait">
        {!celebrating ? (
          <motion.main
            key="ask"
            className="ask-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.1, y: -18 }}
            transition={{ duration: reduced ? 0.2 : 0.42, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="question-card" ref={cardRef}>
              <div className="card-tape" aria-hidden="true" />
              <SparkleIcon className="card-sparkle card-sparkle-top" aria-hidden="true" />
              <HeartIcon className="card-heart" aria-hidden="true" />

              <CuteCharacter />
              <GameQuestion gameName={gameName} />

              <div className="button-row">
                <YesButton onClick={() => setCelebrating(true)} buttonRef={yesButtonRef} />
                <EscapeButton
                  yesButtonRef={yesButtonRef}
                  soundToggleRef={soundToggleRef}
                  cardRef={cardRef}
                />
              </div>

              <motion.p
                className="card-footnote"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.5 }}
              >
                pretty please with a cherry on top? 🍒
              </motion.p>
            </div>
          </motion.main>
        ) : (
          <CelebrationScreen key="celebrate" gameName={gameName} muted={muted} />
        )}
      </AnimatePresence>
    </div>
  )
}
