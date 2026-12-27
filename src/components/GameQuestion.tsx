import { motion, useReducedMotion } from 'motion/react'
import { SparkleIcon } from './Icons'

interface GameQuestionProps {
  gameName: string
}

const LEAD_WORDS = ['Play', 'with', 'me']

export function GameQuestion({ gameName }: GameQuestionProps) {
  const reduced = useReducedMotion()
  const gameWords = gameName.split(' ')
  const fullQuestion = `Play with me ${gameName}?`

  const wordMotion = (index: number) => ({
    initial: reduced
      ? { opacity: 0 }
      : { opacity: 0, y: 26, scale: 0.82, rotate: index % 2 === 0 ? -7 : 6 },
    animate: { opacity: 1, y: 0, scale: 1, rotate: 0 },
    transition: reduced
      ? { duration: 0.3, delay: 0.15 + index * 0.03 }
      : {
          type: 'spring' as const,
          stiffness: 310,
          damping: 17,
          mass: 0.8,
          delay: 0.55 + index * 0.075,
        },
  })

  return (
    <div className="question-block">
      <motion.p
        className="question-eyebrow"
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
      >
        <SparkleIcon className="eyebrow-sparkle" />
        a little invitation for you
        <SparkleIcon className="eyebrow-sparkle eyebrow-sparkle-small" />
      </motion.p>

      <h1 className="question" aria-label={fullQuestion}>
        <span className="question-line" aria-hidden="true">
          {LEAD_WORDS.map((word, index) => (
            <motion.span key={word} className="question-word" {...wordMotion(index)}>
              {word}
            </motion.span>
          ))}
        </span>

        <span className="question-line question-line-game" aria-hidden="true">
          <motion.span
            className="game-highlight"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: reduced ? 0.3 : 0.95,
              duration: reduced ? 0.2 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
          {gameWords.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              className="question-word question-word-game"
              {...wordMotion(LEAD_WORDS.length + index)}
            >
              {word}
            </motion.span>
          ))}
          <motion.span
            className="question-word question-mark"
            {...wordMotion(LEAD_WORDS.length + gameWords.length)}
          >
            ?
          </motion.span>
        </span>
      </h1>
    </div>
  )
}
