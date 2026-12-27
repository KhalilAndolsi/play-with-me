import { useEffect, useMemo, useRef } from 'react'
import confetti from 'canvas-confetti'
import { useReducedMotion } from 'motion/react'

const COLORS = ['#ff7eb0', '#ffb3d1', '#c6a6ff', '#ffe08a', '#a6ead9', '#ffffff', '#ff5f9b']

const HEART_PATH =
  'M12 21.1C11.5 20.7 3.6 14.8 2.4 9.5 1.6 6 3.8 2.8 7.2 2.8c2 0 3.6 1 4.8 2.7 1.2-1.7 2.8-2.7 4.8-2.7 3.4 0 5.6 3.2 4.8 6.7-1.2 5.3-9.1 11.2-9.6 11.6Z'

interface ParticleEffectsProps {
  burstSignal?: number
}

export function ParticleEffects({ burstSignal = 0 }: ParticleEffectsProps) {
  const reduced = useReducedMotion()
  const timers = useRef<number[]>([])

  const shapes = useMemo(() => {
    try {
      return [
        confetti.shapeFromPath(HEART_PATH),
        'star' as const,
        'circle' as const,
        'square' as const,
      ]
    } catch {
      return ['star' as const, 'circle' as const, 'square' as const]
    }
  }, [])

  useEffect(() => {
    if (reduced) return

    const fire = (options: Parameters<typeof confetti>[0], delay: number) => {
      const id = window.setTimeout(() => {
        confetti({ colors: COLORS, zIndex: 35, disableForReducedMotion: true, ...options })
      }, delay)
      timers.current.push(id)
    }

    // Coordinated opening volley: center pop, side cannons, heart shower, encore.
    fire(
      {
        particleCount: 110,
        spread: 100,
        startVelocity: 48,
        scalar: 1.05,
        shapes,
        origin: { x: 0.5, y: 0.62 },
      },
      40,
    )
    fire(
      {
        particleCount: 65,
        angle: 62,
        spread: 62,
        startVelocity: 52,
        scalar: 0.95,
        shapes,
        origin: { x: 0.02, y: 0.8 },
      },
      190,
    )
    fire(
      {
        particleCount: 65,
        angle: 118,
        spread: 62,
        startVelocity: 52,
        scalar: 0.95,
        shapes,
        origin: { x: 0.98, y: 0.8 },
      },
      310,
    )
    fire(
      {
        particleCount: 55,
        spread: 115,
        startVelocity: 28,
        gravity: 0.65,
        scalar: 1.15,
        ticks: 260,
        shapes: [shapes[0], 'star' as const],
        origin: { x: 0.5, y: 0.08 },
      },
      620,
    )
    fire(
      {
        particleCount: 50,
        spread: 80,
        startVelocity: 34,
        scalar: 0.9,
        shapes,
        origin: { x: 0.5, y: 0.55 },
      },
      1150,
    )

    return () => {
      timers.current.forEach((id) => window.clearTimeout(id))
      timers.current = []
      confetti.reset()
    }
  }, [reduced, shapes])

  useEffect(() => {
    if (burstSignal === 0 || reduced) return
    const angle = 50 + Math.random() * 80
    confetti({
      particleCount: 48,
      angle,
      spread: 95,
      startVelocity: 40,
      scalar: 1,
      colors: COLORS,
      shapes,
      zIndex: 35,
      disableForReducedMotion: true,
      origin: { x: 0.2 + Math.random() * 0.6, y: 0.78 },
    })
  }, [burstSignal, reduced, shapes])

  return null
}
