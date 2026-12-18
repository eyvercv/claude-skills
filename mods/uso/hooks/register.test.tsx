import { expect, test } from 'claude-code/testing'

import { advice, bar, label, left, nextMonth, short, when } from './register'

test('bars and labels stay a fixed width', async () => {
  expect(bar(0, 8)).toBe('░░░░░░░░')
  expect(bar(50, 8)).toBe('████░░░░')
  expect(bar(130, 8)).toBe('████████')
  expect(label(7.4)).toBe('  7%')
  expect(label(100)).toBe('100%')
  expect(when(new Date(2026, 11, 18, 17, 5).toISOString())).toBe('18/12 17:05')
  expect(when(nextMonth(new Date(2026, 11, 18)))).toBe('01/01 00:00')
  const now = Date.parse('2026-12-18T12:00:00Z')
  expect(left('2026-12-18T12:42:10Z', now)).toBe('43m')
  expect(left('2026-12-18T16:59:00Z', now)).toBe('4h59m')
  expect(left('2026-12-23T10:00:00Z', now)).toBe('4d22h')
  expect(left('2026-12-18T11:00:00Z', now)).toBe('0m')
})

const S = { model: 'Opus 5.5', effort: 'medium', total: 1_400_000, cached: 1_260_000, context: 120_000, compactAt: 300_000, isCompactSet: true, cacheExpiresAt: null }

test('short numbers and advice', async () => {
  expect([950, 12_400, 999_600, 1_400_000].map(short).join(' ')).toBe('950 12k 1,0M 1,4M')
  expect(advice(S, 20, 0).text).toBe('todo en orden')
  expect(advice({ ...S, context: 260_000 }, 20, 0).tone).toBe('error')
  expect(advice({ ...S, context: 190_000 }, 20, 0).text).toBe('si cambias de tema, /clear')
  expect(advice(S, 95, 0).tone).toBe('error')
  expect(advice({ ...S, effort: 'xhigh' }, 20, 0).tone).toBe('warning')
  expect(advice({ ...S, cacheExpiresAt: 5 }, 20, 10).text).toContain('caché vencida')
  expect(advice({ ...S, compactAt: null, context: 900_000 }, 20, 0).text).toBe('todo en orden')
})

test('the row shows model, context, autocompact and session tokens, and keeps the row beneath', async ($, on) => {
  on('clock.now', () => ({ value: 0 }))
  on('state.get', (_, e) => ({ value: { value: e.key === 'session' ? S : undefined, version: 1 } }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>ponytail</Text>
  })
  const ui = await $.ui.mount({
    plugin: 'uso', component: 'AbovePrompt', surface: 'terminal',
    props: { hasSurvey: false, isCollapsed: false, isWorking: false, maxRows: 10, bodyColumns: 140, scroll: { offset: 0, bodyRows: 10 }, view: {} },
  } as never)
  const row = await ui.find({ type: 'Text', text: /Opus 5\.5/ })
  expect(row?.text).toContain('ctx 120k de 300k (40%) · autocompact 300k')
  expect(row?.text).toContain('sesión 1,4M (90% caché)')
  expect((await ui.find({ type: 'Text', text: /ponytail/ }))?.text).toBe('ponytail')
  await ui.unmount()
})

test('each request adds its tokens, and a subagent does not change the effort shown', async ($, on) => {
  const stored: Record<string, unknown> = {}
  on('session.id', () => ({ value: 'abc' }))
  on('store.set', (_: unknown, e: { key: string; value: unknown }) => { stored[e.key] = e.value; return { value: undefined } })
  const usage = { input_tokens: 10, output_tokens: 20, cache_read_input_tokens: 900, cache_creation_input_tokens: 70, model: 'm' }
  on('turn.step', async function* (_: unknown, e: { turnId: string; index: number }) {
    return { turnId: e.turnId, index: e.index, answer: 'x', toolUses: [], stopReason: 'end_turn', usage }
  } as never)
  for (const agentId of [undefined, 'a1']) {
    const run = $.turn.step({ turnId: 't', index: 0, model: 'm', effort: 'medium', messageCount: 1, agentId } as never) as any
    for await (const _ of run) { /* drain */ }
    await run.result
  }
  expect(JSON.stringify(stored['tokens:abc'])).toBe('{"total":2000,"cached":1800}')
})
