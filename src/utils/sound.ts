type SoundName = 'escape' | 'click' | 'celebrate' | 'happyVoice'

const SOURCES: Record<SoundName, string> = {
  escape: '/audio/escape.wav',
  click: '/audio/click.wav',
  celebrate: '/audio/celebrate.wav',
  happyVoice: '/audio/happy-happy.mp3',
}

const cache = new Map<SoundName, HTMLAudioElement>()
let muted = false
let unlocked = false

function getAudio(name: SoundName): HTMLAudioElement {
  let audio = cache.get(name)
  if (!audio) {
    audio = new Audio(SOURCES[name])
    audio.preload = 'auto'
    cache.set(name, audio)
  }
  return audio
}

/** Loads the short clips into the browser cache so the first interaction has no lag. */
export function preloadSounds(): void {
  if (typeof window === 'undefined') return
  ;(Object.keys(SOURCES) as SoundName[]).forEach(getAudio)
}

/**
 * Browsers block media until a real user gesture. Calling play() synchronously
 * inside the first pointerdown/keydown unlocks the cached elements for the
 * whole session, so hover SFX and delayed celebration sounds work right away.
 */
export function unlockAudio(): void {
  if (typeof window === 'undefined' || unlocked) return
  unlocked = true
  if (muted) return

  try {
    const audio = getAudio('click')
    audio.volume = 0
    const promise = audio.play()
    audio.pause()
    audio.currentTime = 0
    if (promise && typeof promise.catch === 'function') promise.catch(() => {})
  } catch {
    // Ignore browsers without audio support.
  }
}

/** Installs one-time gesture listeners that unlock audio before button handlers run. */
export function installAudioUnlock(): () => void {
  if (typeof window === 'undefined') return () => {}
  const unlock = () => unlockAudio()
  const events = ['pointerdown', 'keydown'] as const
  events.forEach((event) =>
    window.addEventListener(event, unlock, { capture: true, passive: true }),
  )
  return () => {
    events.forEach((event) =>
      window.removeEventListener(event, unlock, { capture: true }),
    )
  }
}

export function setSoundMuted(value: boolean): void {
  muted = value
  if (value) {
    cache.forEach((audio) => {
      audio.pause()
      audio.currentTime = 0
    })
  }
}

export function isSoundMuted(): boolean {
  return muted
}

interface PlayOptions {
  rate?: number
  volume?: number
}

/** Plays a game-style sound effect or voice clip. Safe if autoplay is blocked. */
export function playSound(name: SoundName, options: PlayOptions = {}): void {
  if (muted || typeof window === 'undefined') return

  try {
    // Reuse the cached element so it keeps the user-gesture unlock.
    const audio = getAudio(name)
    audio.volume = options.volume ?? (name === 'happyVoice' ? 0.95 : 0.5)
    audio.playbackRate = options.rate ?? (name === 'happyVoice' ? 1.08 : 1)
    audio.currentTime = 0
    const promise = audio.play()
    if (promise && typeof promise.catch === 'function') promise.catch(() => {})
  } catch {
    // Ignore browsers without audio support.
  }
}
