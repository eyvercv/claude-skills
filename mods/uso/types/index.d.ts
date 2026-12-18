// Percentages 0-100 and reset times (ISO 8601); null = no reading yet.
export type Usage = {
  fiveHour: number | null
  week: number | null
  month: number | null
  fiveHourAt?: string | null
  weekAt?: string | null
  monthAt?: string | null
}

// What the row above the prompt shows about this session.
export type Session = {
  model: string
  effort: string
  // Tokens of every request so far, subagents included: all of them, and the part read from the cache.
  total: number
  cached: number
  // Live context, and the window auto-compaction measures against (null = auto-compaction off).
  context: number
  compactAt: number | null
  // True when that window was set by the person, false when it is the model's own.
  isCompactSet: boolean
  cacheExpiresAt: number | null
}

declare module 'claude-code' {
  interface PluginState {
    uso: { usage: Usage; session: Session }
  }
}
