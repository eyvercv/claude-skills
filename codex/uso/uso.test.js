const test = require('node:test')
const assert = require('node:assert')
const { left, bar, lastLimits, render } = require('./uso')

const now = Date.parse('2026-12-18T12:00:00Z')
const line = r => JSON.stringify({ payload: { type: 'token_count', rate_limits: r } })
const limits = {
  limit_id: 'codex',
  primary: { used_percent: 99, window_minutes: 300, resets_at: now / 1000 + 72 * 60 },
  secondary: { used_percent: 13, window_minutes: 10080, resets_at: now / 1000 + 110 * 3600 },
}

test('countdown', () => {
  assert.equal(left(now + 42.2 * 60_000, now), '43m')
  assert.equal(left(now + 299 * 60_000, now), '4h59m')
  assert.equal(left(now + 110 * 3600_000, now), '4d14h')
})
test('bars', () => {
  assert.equal(bar(13), '█░░░░░░░')
  assert.equal(bar(130), '████████')
  assert.equal(render(limits, now).replace(/\x1b\[\d+m/g, ''), '1h12m ████████ 99%   4d14h █░░░░░░░ 13%')
})
test('a window past its reset shows 0%', () => {
  assert.match(render(limits, now + 2 * 3600_000), /^5h .*░{8}.* 0% /)
})
test('skips other limits and half-written lines', () => {
  const log = [line(limits), line({ limit_id: 'premium', primary: null, secondary: null }), '{"rate_limits":'].join('\n')
  assert.deepEqual(lastLimits(log), limits)
  assert.equal(lastLimits('x'), null)
})
