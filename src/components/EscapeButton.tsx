import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, animate, motion, useReducedMotion } from 'motion/react'
import { SparkleIcon } from './Icons'
import { playSound } from '../utils/sound'

const MESSAGES = [
  'Are you sure? 🥺',
  'Think again!',
  "Don't do this to me!",
  'Pleaseee!',
  'Wrong button!',
  'Nope!',
  'Try again 😂',
  "You can't catch me!",
  'Seriously?!',
  'Give me a chance!',
  'Last chance? 🥹',
  'Nice try!',
]

interface Point {
  x: number
  y: number
}

interface Size {
  width: number
  height: number
}

interface EscapeButtonProps {
  yesButtonRef: RefObject<HTMLButtonElement | null>
  soundToggleRef: RefObject<HTMLDivElement | null>
  cardRef: RefObject<HTMLDivElement | null>
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

function centerOf(rect: DOMRect): Point {
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

/** Accounts for squash-and-stretch peaks and rotation so the visual box stays on screen. */
function safeSize(size: Size): Size {
  return {
    width: size.width * 1.3 + size.height * 0.28,
    height: size.height * 1.3 + size.width * 0.28,
  }
}

function clampCenter(center: Point, size: Size, margin = 18): Point {
  const box = safeSize(size)
  const halfW = box.width / 2
  const halfH = box.height / 2
  const minX = margin + halfW
  const maxX = window.innerWidth - margin - halfW
  const minY = margin + halfH
  const maxY = window.innerHeight - margin - halfH

  return {
    x: minX > maxX ? window.innerWidth / 2 : Math.min(Math.max(center.x, minX), maxX),
    y: minY > maxY ? window.innerHeight / 2 : Math.min(Math.max(center.y, minY), maxY),
  }
}

function boxFromCenter(center: Point, size: Size) {
  return {
    left: center.x - size.width / 2,
    right: center.x + size.width / 2,
    top: center.y - size.height / 2,
    bottom: center.y + size.height / 2,
  }
}

function expand(rect: DOMRect, padding: number) {
  return {
    left: rect.left - padding,
    right: rect.right + padding,
    top: rect.top - padding,
    bottom: rect.bottom + padding,
  }
}

function intersects(
  a: { left: number; right: number; top: number; bottom: number },
  b: { left: number; right: number; top: number; bottom: number },
): boolean {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
}

function rectDistance(
  a: { left: number; right: number; top: number; bottom: number },
  b: { left: number; right: number; top: number; bottom: number },
): number {
  const dx = Math.max(b.left - a.right, a.left - b.right, 0)
  const dy = Math.max(b.top - a.bottom, a.top - b.bottom, 0)
  return Math.hypot(dx, dy)
}

/** Snaps the button clear of Yes in the same frame the label changes, before it springs away. */
function dodgePoint(current: Point, size: Size, avoidRects: DOMRect[]): Point {
  const maxBox = safeSize(size)
  const margin = 14
  const minX = margin + maxBox.width / 2
  const maxX = window.innerWidth - margin - maxBox.width / 2
  const minY = margin + maxBox.height / 2
  const maxY = window.innerHeight - margin - maxBox.height / 2
  const clamped: Point = {
    x: minX > maxX ? window.innerWidth / 2 : Math.min(Math.max(current.x, minX), maxX),
    y: minY > maxY ? window.innerHeight / 2 : Math.min(Math.max(current.y, minY), maxY),
  }
  const yesCenter = avoidRects[0] ? centerOf(avoidRects[0]) : clamped
  const awayLen = Math.hypot(clamped.x - yesCenter.x, clamped.y - yesCenter.y) || 1
  const dir = { x: (clamped.x - yesCenter.x) / awayLen, y: (clamped.y - yesCenter.y) / awayLen }
  const boxes = avoidRects.map((rect) => expand(rect, 6))
  const clear: { point: Point; score: number }[] = []
  let best = clamped
  let bestScore = -Infinity

  for (let dist = 18; dist <= 160; dist += 12) {
    for (let a = 0; a < 16; a += 1) {
      const angle = (a / 16) * Math.PI * 2
      const point = clampCenter(
        {
          x: clamped.x + Math.cos(angle) * dist,
          y: clamped.y + Math.sin(angle) * dist,
        },
        size,
        margin,
      )
      const box = boxFromCenter(point, maxBox)
      const clearance = boxes.reduce((min, rect) => Math.min(min, rectDistance(box, rect)), Infinity)
      const alignment = (point.x - clamped.x) * dir.x + (point.y - clamped.y) * dir.y
      if (clearance > 0) {
        clear.push({ point, score: dist - alignment * 0.5 })
      } else {
        const score = clearance * 2 + alignment * 0.6 - dist * 0.15
        if (score > bestScore) {
          bestScore = score
          best = point
        }
      }
    }
  }

  if (clear.length > 0) {
    clear.sort((a, b) => a.score - b.score)
    return clear[0].point
  }
  return best
}

function pathClearance(from: Point, to: Point, size: Size, avoidRects: DOMRect[]): number {
  const pathBox = safeSize(size)
  const boxes = avoidRects.map((rect) => expand(rect, 6))
  let minClearance = Infinity
  const steps = 24

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    const point = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }
    const box = boxFromCenter(point, pathBox)
    for (const rect of boxes) {
      const dx = Math.max(rect.left - box.right, box.left - rect.right, 0)
      const dy = Math.max(rect.top - box.bottom, box.top - rect.bottom, 0)
      const distance = Math.hypot(dx, dy)
      minClearance = Math.min(minClearance, distance)
    }
  }
  return minClearance
}

function pickNextCenter(
  current: Point,
  size: Size,
  avoidRects: DOMRect[],
  softAvoidRects: DOMRect[],
): Point {
  const box = safeSize(size)
  const margin = 20
  const minX = margin + box.width / 2
  const maxX = window.innerWidth - margin - box.width / 2
  const minY = margin + box.height / 2
  const maxY = window.innerHeight - margin - box.height / 2
  const minTravel = Math.min(190, Math.max(90, window.innerWidth * 0.22))
  const hardBoxes = avoidRects.map((rect) => expand(rect, 24))
  const softBoxes = softAvoidRects.map((rect) => expand(rect, -12))
  const preferred: Point[] = []
  const acceptable: Point[] = []
  const shortHops: Point[] = []
  const fallback: { point: Point; score: number }[] = []

  for (let i = 0; i < 140; i += 1) {
    const candidate: Point = {
      x: minX > maxX ? window.innerWidth / 2 : rand(minX, maxX),
      y: minY > maxY ? window.innerHeight / 2 : rand(minY, maxY),
    }
    const travel = Math.hypot(candidate.x - current.x, candidate.y - current.y)
    const candidateBox = boxFromCenter(candidate, box)
    if (hardBoxes.some((rect) => intersects(candidateBox, rect))) continue
    if (pathClearance(current, candidate, size, avoidRects) <= 0) {
      fallback.push({ point: candidate, score: travel })
      continue
    }

    if (travel >= minTravel) {
      acceptable.push(candidate)
      if (!softBoxes.some((rect) => intersects(candidateBox, rect))) preferred.push(candidate)
    } else if (travel >= minTravel * 0.3) {
      shortHops.push(candidate)
    }
  }

  const pool = preferred.length > 0 ? preferred : acceptable.length > 0 ? acceptable : shortHops
  if (pool.length > 0) return pool[Math.floor(Math.random() * pool.length)]

  // Very tight viewport fallback: shortest hop with the most clearance from Yes.
  if (fallback.length > 0) {
    fallback.sort((a, b) => a.score - b.score)
    return clampCenter(fallback[0].point, size, margin)
  }

  let best = clampCenter(current, size, margin)
  let bestScore = -Infinity
  for (let i = 0; i < 60; i += 1) {
    const candidate: Point = {
      x: minX > maxX ? window.innerWidth / 2 : rand(minX, maxX),
      y: minY > maxY ? window.innerHeight / 2 : rand(minY, maxY),
    }
    const travel = Math.hypot(candidate.x - current.x, candidate.y - current.y)
    const candidateBox = boxFromCenter(candidate, box)
    const clearance = hardBoxes.reduce((min, rect) => {
      const dx = Math.max(rect.left - candidateBox.right, candidateBox.left - rect.right, 0)
      const dy = Math.max(rect.top - candidateBox.bottom, candidateBox.top - rect.bottom, 0)
      return Math.min(min, Math.hypot(dx, dy))
    }, Infinity)
    const score = travel * 0.4 + clearance * 2
    if (score > bestScore) {
      bestScore = score
      best = candidate
    }
  }
  return clampCenter(best, size, margin)
}

export function EscapeButton({ yesButtonRef, soundToggleRef, cardRef }: EscapeButtonProps) {
  const reduced = useReducedMotion()
  const slotRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const shellAnimRef = useRef<ReturnType<typeof animate> | null>(null)
  const squashRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const messageIndexRef = useRef(-1)
  const centerRef = useRef<Point | null>(null)
  const sizeRef = useRef<Size>({ width: 132, height: 62 })
  const rotationRef = useRef(-4)
  const lastEscapeAt = useRef(0)
  const escapeSeq = useRef(0)
  const placedSeq = useRef(0)
  const poofSeq = useRef(0)

  const [messageIndex, setMessageIndex] = useState(-1)
  const [announcement, setAnnouncement] = useState('')
  const [poof, setPoof] = useState<{ id: number; x: number; y: number } | null>(null)

  const text = messageIndex < 0 ? 'No' : MESSAGES[messageIndex]

  const positionShell = useCallback(
    (instant: boolean, dodge?: Point) => {
      const shell = shellRef.current
      const center = centerRef.current
      if (!shell || !center) return
      const pos = clampCenter(center, sizeRef.current)
      shellAnimRef.current?.stop()
      if (dodge) {
        // Write the dodge synchronously so the spring starts from the clear spot.
        shell.style.transform = `translateX(${dodge.x}px) translateY(${dodge.y}px)`
      }
      shellAnimRef.current = animate(
        shell,
        { x: pos.x, y: pos.y, rotate: rotationRef.current },
        instant || reduced
          ? { duration: 0 }
          : { type: 'spring', stiffness: 320, damping: 34, mass: 0.8, velocity: 0 },
      )
    },
    [reduced],
  )

  const measureButton = useCallback(() => {
    const el = buttonRef.current
    if (el) sizeRef.current = { width: el.offsetWidth, height: el.offsetHeight }
  }, [])

  // Anchor on first paint, then reposition imperatively whenever the message width changes.
  useLayoutEffect(() => {
    measureButton()
    messageIndexRef.current = messageIndex

    if (centerRef.current === null) {
      const rect = slotRef.current?.getBoundingClientRect()
      if (!rect) return
      centerRef.current = centerOf(rect)
      positionShell(true)

      animate(
        squashRef.current,
        { opacity: 1, scale: 1 },
        reduced
          ? { duration: 0.3, delay: 0.45 }
          : { type: 'spring', stiffness: 300, damping: 15, delay: 1.25 },
      )
      return
    }

    if (escapeSeq.current !== placedSeq.current) {
      placedSeq.current = escapeSeq.current
      const avoid = [yesButtonRef.current, soundToggleRef.current]
        .filter((el): el is HTMLDivElement | HTMLButtonElement => Boolean(el))
        .map((el) => el.getBoundingClientRect())
      const softAvoid = cardRef.current ? [cardRef.current.getBoundingClientRect()] : []
      const dodge = dodgePoint(centerRef.current, sizeRef.current, avoid)
      const target = clampCenter(
        pickNextCenter(dodge, sizeRef.current, avoid, softAvoid),
        sizeRef.current,
      )
      ;(window as unknown as Record<string, unknown>).__escDebug = {
        from: centerRef.current,
        dodge,
        target,
        size: sizeRef.current,
        avoid,
      }
      centerRef.current = target
      positionShell(false, dodge)
    }
  }, [messageIndex, measureButton, positionShell, reduced, yesButtonRef, soundToggleRef, cardRef])

  // Keep the button inside the viewport on resize / font load.
  useEffect(() => {
    let cancelled = false
    const handleResize = () => {
      measureButton()
      if (messageIndexRef.current < 0) {
        const rect = slotRef.current?.getBoundingClientRect()
        if (!rect) return
        centerRef.current = centerOf(rect)
      } else if (centerRef.current) {
        centerRef.current = clampCenter(centerRef.current, sizeRef.current)
      }
      positionShell(true)
    }
    window.addEventListener('resize', handleResize)
    document.fonts?.ready.then(() => {
      if (!cancelled) handleResize()
    })
    return () => {
      cancelled = true
      window.removeEventListener('resize', handleResize)
    }
  }, [measureButton, positionShell])

  useEffect(() => {
    if (!poof) return
    const timer = window.setTimeout(() => setPoof(null), 600)
    return () => window.clearTimeout(timer)
  }, [poof])

  const escape = useCallback(() => {
    const now = performance.now()
    if (now - lastEscapeAt.current < 110) return
    lastEscapeAt.current = now
    playSound('escape', { rate: rand(0.92, 1.16), volume: 0.42 })

    // Record where the button actually is right now, which may be mid-flight
    // from a previous escape during rapid clicks/hovers.
    const shellRect = shellRef.current?.getBoundingClientRect()
    const departure =
      shellRect && shellRect.width > 0 && shellRect.height > 0
        ? centerOf(shellRect)
        : (centerRef.current ??
          centerOf(slotRef.current?.getBoundingClientRect() ?? new DOMRect()))
    centerRef.current = clampCenter(departure, sizeRef.current)
    poofSeq.current += 1
    setPoof({ id: poofSeq.current, x: departure.x, y: departure.y })

    escapeSeq.current += 1
    const currentIdx = messageIndexRef.current
    const nextIdx =
      currentIdx + 1 < MESSAGES.length ? currentIdx + 1 : Math.floor(rand(0, MESSAGES.length))
    const safeIdx = nextIdx === currentIdx ? (nextIdx + 1) % MESSAGES.length : nextIdx

    setMessageIndex(safeIdx)
    setAnnouncement(MESSAGES[safeIdx])

    const previousRotation = rotationRef.current
    let nextRotation = rand(-14, 14)
    if (Math.abs(nextRotation - previousRotation) < 6) {
      nextRotation = nextRotation > 0 ? nextRotation - 10 : nextRotation + 10
    }
    rotationRef.current = nextRotation

    animate(
      squashRef.current,
      {
        opacity: 1,
        scaleX: [1, reduced ? 1.05 : 1.18, reduced ? 0.97 : 0.9, 1],
        scaleY: [1, reduced ? 0.96 : 0.82, reduced ? 1.02 : 1.12, 1],
      },
      { duration: reduced ? 0.16 : 0.42, ease: 'easeOut' },
    )
  }, [reduced])

  return (
    <>
      {/* Reserves stable layout space so the button never causes layout shifts. */}
      <div className="escape-slot" ref={slotRef} aria-hidden="true">
        <span className="escape-slot-hint">no</span>
      </div>

      {createPortal(
        <>
          <div
            className="escape-shell"
            ref={shellRef}
            style={{ left: 0, top: 0, position: 'fixed' }}
          >
            <div
              className="escape-squash"
              ref={squashRef}
              style={{ opacity: 0, transform: 'scale(0.45)' }}
            >
              <motion.button
                ref={buttonRef}
                type="button"
                className="escape-button"
                aria-label={text}
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') escape()
                }}
                onPointerDown={(event) => {
                  event.preventDefault()
                  escape()
                }}
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  escape()
                }}
                onFocus={escape}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    escape()
                  }
                }}
                whileHover={reduced ? undefined : { scale: 1.07, rotate: -2 }}
                whileTap={reduced ? undefined : { scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              >
                {text}
              </motion.button>
            </div>
          </div>

          <AnimatePresence>
            {poof && (
              <motion.div
                key={poof.id}
                className="escape-poof"
                style={{ left: poof.x, top: poof.y }}
                initial={{ opacity: 1, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                aria-hidden="true"
              >
                {[0, 1, 2, 3, 4].map((i) => {
                  const angle = (i / 5) * Math.PI * 2 + 0.4
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * 34,
                        y: Math.sin(angle) * 30,
                        scale: [0.2, 1.1, 0],
                        opacity: [1, 0.9, 0],
                        rotate: i % 2 === 0 ? 60 : -60,
                      }}
                      transition={{ duration: 0.52, ease: 'easeOut' }}
                    >
                      <SparkleIcon />
                    </motion.span>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </>,
        document.body,
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  )
}
