// Percentages 0-100 and reset times (ISO 8601); null = no reading yet.
export type Usage = {
  fiveHour: number | null
  week: number | null
  month: number | null
  fiveHourAt?: string | null
  weekAt?: string | null
  monthAt?: string | null
}

declare module 'claude-code' {
  interface PluginState {
    uso: { usage: Usage }
  }
}
