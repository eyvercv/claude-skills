// Percentages 0-100; null = no reading yet.
export type Usage = { fiveHour: number | null; week: number | null; month: number | null }

declare module 'claude-code' {
  interface PluginState {
    uso: { usage: Usage }
  }
}
