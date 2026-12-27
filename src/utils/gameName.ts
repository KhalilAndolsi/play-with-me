const FALLBACK_GAME = 'a game'
const MAX_GAME_LENGTH = 42

/** Reads the game name from `?game=` and keeps it safe to render. */
export function getGameName(search: string = window.location.search): string {
  const raw = new URLSearchParams(search).get('game')?.trim() ?? ''
  const collapsed = raw.replace(/\s+/g, ' ')
  if (!collapsed) return FALLBACK_GAME
  return collapsed.length > MAX_GAME_LENGTH
    ? `${collapsed.slice(0, MAX_GAME_LENGTH - 1).trimEnd()}…`
    : collapsed
}
