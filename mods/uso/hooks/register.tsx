import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Usage } from '../types'

const EMPTY: Usage = { fiveHour: null, week: null, month: null, fiveHourAt: null, weekAt: null, monthAt: null }
const usage = atom({ plugin: 'uso', key: 'usage' } as const, EMPTY)
const URL = 'https://api.anthropic.com/api/oauth/usage'
const MONTH_EVERY_MS = 5 * 60_000
// A bit wider than ponytail's "Review Audit Board Details [-]" (33 columns).
const TOTAL = 38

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
  const at = (v: unknown) => (typeof v === 'string' ? v : undefined)
  if (f !== undefined) out.fiveHour = f
  if (w !== undefined) out.week = w
  out.fiveHourAt = at(j.five_hour?.resets_at) ?? null
  out.weekAt = at(j.seven_day?.resets_at) ?? null
  const x = j.extra_usage
  if (x?.is_enabled) {
    out.month = pct(x.utilization) ?? (x.monthly_limit ? (100 * x.used_credits) / x.monthly_limit : undefined)
    out.monthAt = at(x.resets_at) ?? nextMonth()
  }
  return out
}

// shortcut: extra usage is taken to reset on the 1st of each month at 00:00 when the reply names no date; read the billing date if that is wrong.
export function nextMonth(now = new Date()): string {
  return new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString()
}

// "18/12 17:00", local time.
export function when(iso: string): string {
  const d = new Date(iso)
  const two = (n: number) => String(n).padStart(2, '0')
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} ${two(d.getHours())}:${two(d.getMinutes())}`
}

// Time left until `iso`: "43m", "4h12m" under a day, else "4d3h".
export function left(iso: string, now: number): string {
  const m = Math.max(0, Math.ceil((Date.parse(iso) - now) / 60_000))
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  return h < 24 ? `${h}h${String(m % 60).padStart(2, '0')}m` : `${Math.floor(h / 24)}d${h % 24}h`
}

export const bar = (p: number, width: number) => {
  const n = Math.max(0, Math.min(width, Math.round((p / 100) * width)))
  return '█'.repeat(n) + '░'.repeat(width - n)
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
    // The countdowns move with the clock alone: one redraw a minute, nothing fetched.
    $.clock.every(60_000, () => $.ui.invalidate('ui.render'))
    return next(e)
  })

  // Pushed by the engine after each turn: 5 h and weekly cost nothing extra.
  on('session.measure', async ($, e, next) => {
    const of = (kind: string) => e.rateLimits.find(r => r.kind === kind)
    const f = of('five_hour'), w = of('seven_day')
    if (f || w) {
      await update($, usage, u => ({
        ...u,
        fiveHour: f?.percentUsed ?? u.fiveHour,
        week: w?.percentUsed ?? u.week,
        fiveHourAt: f?.resetsAt ?? u.fiveHourAt,
        weekAt: w?.resetsAt ?? u.weekAt,
      }))
      await $.store.set('usage', { ...(await read($, usage)) })
    }
    void refresh($)
    return next(e)
  })

  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const u = await read($, usage)
    const now = await $.clock.now()
    const tag = (at: string | null | undefined, fallback: string) => (at ? left(at, now) : fallback).padStart(5)
    const rows: [string, number, string | null | undefined][] = []
    if (u.fiveHour !== null) rows.push([tag(u.fiveHourAt, '5h'), u.fiveHour, u.fiveHourAt])
    if (u.week !== null) rows.push([tag(u.weekAt, 'sem'), u.week, u.weekAt])
    if (u.month !== null) rows.push(['mes', u.month, u.monthAt])
    const cols = e.props.floatColumns
    void $.store.set('cols', cols)
    if (rows.length === 0 || cols < TOTAL) return next(e)
    // Reset times only where they fit; the bars never give way to them.
    const showAt = cols >= TOTAL + rows.reduce((n, [, , at]) => n + (at ? 13 : 0), 0)
    // Each row is "<k> <bar> 100%", two blanks between rows; the bars share what is left of TOTAL.
    const fixed = rows.reduce((n, [k]) => n + k.length + 5, 0) + 2 * (rows.length - 1)
    const barWidth = Math.floor((TOTAL - fixed) / rows.length)

    const { Box, Text } = $.ui.resolve(e)
    // Floats one row above everything stacked on the prompt (ponytail's row), right-aligned with it.
    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" right={0} flexDirection="row" gap={2}>
          {rows.map(([k, p, at]) => (
            <Text key={k}>
              <Text dimColor>{k} </Text>
              <Text color={tone(p)}>{bar(p, barWidth)}</Text>
              <Text>{label(p)}</Text>
              {showAt && at ? <Text dimColor> ↻{when(at)}</Text> : null}
            </Text>
          ))}
        </Box>
      </Box>
    )
  })
}
