import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Usage } from '../types'

const EMPTY: Usage = { fiveHour: null, week: null, month: null }
const usage = atom({ plugin: 'uso', key: 'usage' } as const, EMPTY)
const URL = 'https://api.anthropic.com/api/oauth/usage'
const MONTH_EVERY_MS = 5 * 60_000
const WIDTH = 8
const PONYTAIL_BUTTONS = 36

// The monthly extra-usage spend is not in the pushed rate limits: one small request, at most every 5 min.
// shortcut: undocumented claude.ai endpoint; if it changes the month bar just stays at its last value.
async function fetchUsage($: EngineInterface): Promise<Partial<Usage>> {
  const auth = (await $.session.authorize())?.handle
  if (!auth) return {}
  const r = await $.http.fetch(URL, { auth, headers: { 'anthropic-beta': 'oauth-2025-04-20' }, timeoutMs: 10_000 })
  if (!r.ok) return {}
  const j = JSON.parse(r.text)
  const pct = (v: unknown) => (typeof v === 'number' ? v : undefined)
  const out: Partial<Usage> = {}
  const f = pct(j.five_hour?.utilization), w = pct(j.seven_day?.utilization)
  if (f !== undefined) out.fiveHour = f
  if (w !== undefined) out.week = w
  const x = j.extra_usage
  if (x?.is_enabled) out.month = pct(x.utilization) ?? (x.monthly_limit ? (100 * x.used_credits) / x.monthly_limit : undefined)
  return out
}

export const bar = (p: number) => {
  const n = Math.max(0, Math.min(WIDTH, Math.round((p / 100) * WIDTH)))
  return '█'.repeat(n) + '░'.repeat(WIDTH - n)
}
export const label = (p: number) => `${Math.round(p)}%`.padStart(4)
const tone = (p: number) => (p >= 90 ? 'error' : p >= 70 ? 'warning' : 'success')

let lastFetch = 0

async function refresh($: EngineInterface) {
  const now = await $.clock.now()
  if (now - lastFetch < MONTH_EVERY_MS) return
  lastFetch = now
  const got = await fetchUsage($).catch(() => ({}))
  if (Object.keys(got).length === 0) return
  await update($, usage, u => ({ ...u, ...got }))
  await $.store.set('usage', { ...(await read($, usage)) })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // Last known values first, so a new session shows bars right away.
    const saved = (await $.store.get('usage')) as Usage | undefined
    if (saved) await update($, usage, () => ({ ...EMPTY, ...saved }))
    void refresh($)
    return next(e)
  })

  // Pushed by the engine after each turn: 5 h and weekly cost nothing extra.
  on('session.measure', async ($, e, next) => {
    const of = (kind: string) => e.rateLimits.find(r => r.kind === kind)?.percentUsed
    const f = of('five_hour'), w = of('seven_day')
    if (f !== undefined || w !== undefined) {
      await update($, usage, u => ({ ...u, fiveHour: f ?? u.fiveHour, week: w ?? u.week }))
      await $.store.set('usage', { ...(await read($, usage)) })
    }
    void refresh($)
    return next(e)
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const u = await read($, usage)
    const rows: [string, number][] = []
    if (u.fiveHour !== null) rows.push(['5h', u.fiveHour])
    if (u.week !== null) rows.push(['sem', u.week])
    if (u.month !== null) rows.push(['mes', u.month])
    const width = rows.reduce((n, [k]) => n + k.length + WIDTH + 6, 0) - 1
    if (rows.length === 0 || e.props.floatColumns < width + PONYTAIL_BUTTONS) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    // Floats up into ponytail's row (the top of what is stacked on the prompt), left of its buttons.
    // shortcut: PONYTAIL_BUTTONS is the width of "Review Audit Board Details [-]"; adjust if ponytail changes them.
    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" bottom={-1} right={PONYTAIL_BUTTONS} width={width} flexDirection="row" gap={1}>
          {rows.map(([k, p]) => (
            <Text key={k}>
              <Text dimColor>{k} </Text>
              <Text color={tone(p)}>{bar(p)}</Text>
              <Text>{label(p)}</Text>
            </Text>
          ))}
        </Box>
      </Box>
    )
  })
}
