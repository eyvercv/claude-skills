import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Session, Usage } from '../types'

const EMPTY: Usage = { fiveHour: null, week: null, month: null, fiveHourAt: null, weekAt: null, monthAt: null }
const usage = atom({ plugin: 'uso', key: 'usage' } as const, EMPTY)
const NONE: Session = { model: '', effort: '', total: 0, cached: 0, context: 0, compactAt: null, isCompactSet: false, cacheExpiresAt: null }
const session = atom({ plugin: 'uso', key: 'session' } as const, NONE)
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

// 950, 12k, 1,4M.
export const short = (n: number) =>
  n < 1000 ? String(n) : n < 999_500 ? `${Math.round(n / 1000)}k` : `${(n / 1e6).toFixed(1).replace('.', ',')}M`

// One line of advice: the first thing that would save the most tokens right now.
export function advice(s: Session, fiveHour: number | null, now: number): { text: string; tone?: 'warning' | 'error' } {
  const full = s.compactAt ? (100 * s.context) / s.compactAt : 0
  if (full >= 85) return { text: 'contexto casi lleno: /compact, o /clear si cambias de tema', tone: 'error' }
  if (fiveHour !== null && fiveHour >= 90) return { text: 'límite de 5 h casi agotado: deja lo pesado para después', tone: 'error' }
  if (/^(high|xhigh|max)$/.test(s.effort)) return { text: 'esfuerzo alto: /effort medium basta para casi todo', tone: 'warning' }
  if (full >= 60) return { text: 'si cambias de tema, /clear', tone: 'warning' }
  if (s.cacheExpiresAt !== null && s.cacheExpiresAt < now && s.context > 50_000)
    return { text: 'caché vencida: si es otro tema, /clear antes de seguir', tone: 'warning' }
  return { text: 'todo en orden' }
}

// Model, context and the configured auto-compaction window; a local estimate, no request is sent.
async function measure($: EngineInterface) {
  const [model, u] = await Promise.all([$.session.model(), $.session.usage({ breakdown: 'summary' })])
  const b = u.context.breakdown
  await update($, session, s => ({
    ...NONE,
    ...s,
    model: b?.modelLabel ?? model,
    context: u.context.tokens ?? 0,
    compactAt: b?.isAutoCompactEnabled ? b.rawMaxTokens : null,
    isCompactSet: b?.autocompactSource === 'settings' || b?.autocompactSource === 'env',
    cacheExpiresAt: u.promptCache?.expiresAt ?? null,
  }))
}

// shortcut: one small entry per session is never deleted; prune by date if the store grows.
const tokensKey = async ($: EngineInterface) => `tokens:${await $.session.id()}`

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
    // A resumed session goes on from its own count; a new one (or /clear) starts at zero.
    const past = (await $.store.get(await tokensKey($))) as Pick<Session, 'total' | 'cached'> | undefined
    await update($, session, s => ({ ...NONE, ...s, total: past?.total ?? 0, cached: past?.cached ?? 0 }))
    void measure($).catch(() => undefined)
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
    void measure($).catch(() => undefined)
    void refresh($)
    return next(e)
  })

  // Every model request, the subagents' too. Counting never breaks the answer.
  on('turn.step', async function* ($, e, next) {
    const r = yield* next(e)
    const t = r.usage
    if (t) {
      try {
        const cached = t.cache_read_input_tokens
        const all = cached + t.input_tokens + t.output_tokens + t.cache_creation_input_tokens
        const s = await update($, session, s => ({
          ...NONE,
          ...s,
          total: (s.total ?? 0) + all,
          cached: (s.cached ?? 0) + cached,
          effort: e.agentId === undefined ? String(e.effort ?? '') : s.effort,
        }))
        await $.store.set(await tokensKey($), { total: s.total, cached: s.cached })
      } catch {}
    }
    return r
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    const below = await next(e).catch(() => undefined)
    const s = { ...NONE, ...(await read($, session)) }
    if (s.model === '') return below ?? next(e)
    const tip = advice(s, (await read($, usage)).fiveHour, await $.clock.now())
    const full = s.compactAt ? (100 * s.context) / s.compactAt : null
    const { Box, Text } = $.ui.resolve(e)
    const row = (
      <Text key="uso-session" wrap="truncate-end">
        <Text bold>{s.model}</Text>
        {s.effort ? <Text dimColor> {s.effort}</Text> : null}
        <Text dimColor>{'  ctx '}</Text>
        <Text color={full === null ? undefined : tone(full)}>{short(s.context)}</Text>
        {full === null ? <Text dimColor> · autocompact no</Text> : <Text dimColor> de {short(s.compactAt!)} ({Math.round(full)}%) · autocompact {s.isCompactSet ? short(s.compactAt!) : 'auto'}</Text>}
        <Text dimColor>{'  sesión '}</Text>
        <Text>{short(s.total)}</Text>
        {s.total > 0 ? <Text dimColor> ({Math.round((100 * s.cached) / s.total)}% caché)</Text> : null}
        <Text color={tip.tone} dimColor={!tip.tone}>{'  → '}{tip.text}</Text>
      </Text>
    )
    // ponytail's row shares this slot: keep it, under ours.
    return <Box flexDirection="column">{row}{below}</Box>
  }).catch(($, e, next) => next(e))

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
